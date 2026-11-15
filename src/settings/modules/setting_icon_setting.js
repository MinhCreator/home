import { createEffect } from "solid-js";
import { SettingTemplate } from "./setting_template";
import { createStore } from "solid-js/store";

import { setRootVar } from "~/utils/root";

import { Switch, SwitchControl, SwitchThumb } from "~/components/ui/switch"

export class ShowIcon extends SettingTemplate {
    constructor(name, heading) {
        super(name, heading, {
            show_icon: true
        })
    }

    update() {
        super.update()

        if (this.settings.show_icon) {
            setRootVar('show-icon', 'block')
        } else {
            setRootVar('show-icon', 'none')
        }
    }

    render() {
        const [store, setStore] = createStore({
            ...this.settings,
            ...this.to_be_saved
        })

        createEffect(() => {
            this.to_be_saved['show_icon'] = store.show_icon
        })

        return (
            <div class="flex justify-between items-center">
                <div>
                    <p class="text-sm">Show Settings Icon</p>
                    <p class='text-xs text-gs-50'>Decides whether or not to show the settings icon on the bottom right</p>
                </div>
                <Switch class='mr-4' checked={store.show_icon} onChange={(value) => setStore('show_icon', value)}>
                    <SwitchControl>
                        <SwitchThumb />
                    </SwitchControl>
                </Switch>
            </div>
        )
    }
}