import { createEffect } from "solid-js";
import { SettingTemplate } from "./setting_template";
import { createStore } from "solid-js/store";

import { HSVWheel } from 'solid-tiny-color';
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover"
import { getHSV, hsvToString, formatColor } from "~/utils/color";
import { setRootVar } from "~/utils/root";

import { Switch, SwitchControl, SwitchThumb } from "~/components/ui/switch"

export class TimeTrail extends SettingTemplate {
    constructor(name, heading) {
        super(name, heading, {
            trail_color: '#005ec2',
            custom_color: false
        })
    }

    get_trail_color() {
        return this.settings.trail_color;
    }

    update() {
        super.update()

        if (this.settings.custom_color) {
            setRootVar('trail-color', formatColor(this.settings.trail_color))
        } else {
            setRootVar('trail-color', 'var(--color-accent-50)')
        }
    }

    render() {
        const [store, setStore] = createStore({
            ...this.settings,
            ...this.to_be_saved
        })

        createEffect(() => {
            this.to_be_saved['trail_color'] = store.trail_color
            this.to_be_saved['custom_color'] = store.custom_color
        })

        return (
            <div class='space-y-2'>
                <div class="flex justify-between items-center">
                    <div>
                        <p class="text-sm">Use Custom Trail Color</p>
                        <p class='text-xs text-gs-50'>Decides whether or not to use a custom color for the trail.</p>
                    </div>
                    <Switch class='mr-4' checked={store.custom_color} onChange={(value) => setStore('custom_color', value)}>
                        <SwitchControl>
                            <SwitchThumb />
                        </SwitchControl>
                    </Switch>
                </div>

                <div class="flex justify-between items-center">
                    <div>
                        <p class="text-sm">Trail Color</p>
                        <p class='text-xs text-gs-50'>Set the color of the trail after the time.</p>
                    </div>
                    <div class='h-10 mr-4'>
                        <Popover>
                            <PopoverTrigger style={{ "background": formatColor(store.trail_color) }} class='cursor-pointer h-[90%] border border-border aspect-square rounded-md'>
                            </PopoverTrigger>
                            <PopoverContent class='p-2 w-min'>
                                <div>
                                    <p class='mb-2 text-center w-full'>Color Picker</p>
                                    <HSVWheel class="w-40 h-40"
                                        hsv={getHSV(store.trail_color)} onHSVChange={(value) => setStore("trail_color", hsvToString(value))} strokeWidth={0.15} />
                                </div>
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
            </div>
        )
    }
}