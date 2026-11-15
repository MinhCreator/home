import { For } from "solid-js";
import { changelog, VERSION } from "~/changelog";
import { SettingTemplate } from "./setting_template";

export class About extends SettingTemplate {
    constructor(name, heading) {
        super(name, heading)
    }

    render() {
        const hash = import.meta.env.PROD ? __COMMIT_HASH__ : ''
        const short = hash != '' ? hash.slice(0, 7) : 'no commit found'
        const commit_url = `https://gitlab.com/d6f4e5/home/-/commit/${hash}`

        return (
            <div class="space-y-2 text-sm">
                <p class='mb-4'>Hey, this is just some project that I built for myself. Simple homepage with some random features :)</p>
                <div class="flex">
                    <p>Current commit version: </p>
                    <a
                        href={commit_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="flex hover:text-accent-30 transition-colors"
                        title={`View deployment commit ${hash}`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-git-commit-vertical-icon lucide-git-commit-vertical"><path d="M12 3v6"/><circle cx="12" cy="12" r="3"/><path d="M12 15v6"/></svg>
                        <p>{short}</p>
                    </a>
                </div>
                <div class="mt-6 space-y-4">
                    <div class="flex items-baseline justify-between">
                        <p class="uppercase tracking-widest text-xs text-gs-50">Changelog</p>
                        <p class="text-xs text-gs-50">v{VERSION}</p>
                    </div>
                    <div class='max-h-[42vh] overflow-auto px-2'>
                        <For each={changelog}>
                            {(entry) => (
                                <div>
                                    <div class="flex items-baseline gap-2">
                                        <p class="text-sm">v{entry.version}</p>
                                        <p class="text-xs text-gs-50">{entry.date}</p>
                                    </div>
                                    <ul class="mt-1 space-y-1">
                                        <For each={entry.changes}>
                                            {(change) => (
                                                <li class="flex gap-2 text-xs text-gs-50">
                                                    <span aria-hidden="true">•</span>
                                                    <span>{change}</span>
                                                </li>
                                            )}
                                        </For>
                                    </ul>
                                </div>
                            )}
                        </For>
                    </div>
                </div>
                <p class='text-gs-50 pt-2'>© 2026 d6f4e5</p>
            </div>
        )
    }
}
