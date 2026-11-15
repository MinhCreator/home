// Bump VERSION whenever you add a new entry at the top of the changelog.
// The update notice compares VERSION against the last version seen in localStorage.
export const VERSION = "1.0.1";

export const changelog = [
    {
        version: "1.0.1",
        date: "2026-11-15",
        changes: [
            "Added a changelog to the about settings page.",
            "A one-time notice now appears when the homepage updates.",
            "Settings can be opened with Ctrl/Cmd + . or the button in the bottom right.",
            "The time trail now supports a custom colour."
        ]
    },
    {
        version: "1.0.0",
        date: "2026-11-05",
        changes: [
            "Fixed the progress widget showing 0.00% when animation was disabled.",
            "Updated dependencies and removed leftover console output.",
            "Imported settings are validated more thoroughly before being applied."
        ]
    }
];
