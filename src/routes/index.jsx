import { onMount } from "solid-js";
import { CalDate } from "~/components/CalDate";
import { Search } from "~/components/Search";
import { Time } from "~/components/Time";
import { settings } from "~/settings/settings";

export default function Home() {
    onMount(() => settings.load())

    return (
        <div class="grid place-items-center content-center h-screen w-screen space-y-8">
            <div class="select-none text-center w-3/5">
                <Time TimeTrailSetting={settings.get('time')}></Time>
                <CalDate></CalDate>
                <br></br>
                <Search SearchSetting={settings.get('search')}></Search>
            </div>
            <div id='widget-parent'>
                {settings.get('widgets').wrapped_render_widgets()}
            </div>
            <div>
                {settings.render()}
            </div>
            <div id='settings-menu' onClick={() => {
                settings.expose_set_open()(true);
            }} style={{
                'display': 'var(--show-icon)'
            }} class='fixed bottom-10 right-10 bg-bg text-text p-3 rounded-full opacity-50 hover:opacity-100 transition-all border-border hover:cursor-pointer border'> 
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-settings preview-icon"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg>
            </div>
        </div>
    );
}
