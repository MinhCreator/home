import { Progress } from "~/components/ui/progress";
import WidgetTemplate from "./widgets_template";
import { createSignal, onMount } from "solid-js";
import CountUp from "solid-countup";

export default class ProgressWidget extends WidgetTemplate {
    static name = "Time Progress";
    static description =
        "A time progress widget to keep track of how much of the year has passed. Can be animated or not.";
    static version = "1.0";
    static last_modified = new Date("2026-09-14");

    constructor(settings) {
        super({
            animate: true,
            ...settings,
        });
    }

    render_content() {
        const getYearProgress = () => {
            const now = new Date();
            const start = new Date(now.getFullYear(), 0, 1);
            const end = new Date(now.getFullYear() + 1, 0, 1);

            const total = end - start;
            const elapsed = now - start;

            const progress = (elapsed / total) * 100;

            return progress;
        };

        let currentYearProgress = getYearProgress();

        const [progress, setProgress] = createSignal((0.0).toFixed(2));
        let tick = 0;

        const getCurve = (x) => {
            return 0.5 * Math.tanh(3.5 * (x - 0.8)) + 0.5;
        };

        const animateProgress = () => {
            if (tick >= 2) {
                setProgress(getYearProgress());
            } else {
                tick += 0.006;
                setProgress((getCurve(tick) * currentYearProgress).toFixed(2));
                requestAnimationFrame(animateProgress);
            }
        };

        onMount(() => {
            if (this.settings.animate) {
                setTimeout(() => requestAnimationFrame(animateProgress), 100);
            } else {
                setProgress(currentYearProgress);
            }
        });

        return (
            <div class="bg-accent-80 rounded-md grid place-items-center">
                <div class="text text-center w-full px-4 overflow-x-hidden">
                    <p>The Year Is</p>
                    <CountUp
                        endVal={getYearProgress()}
                        decimalPlaces={2}
                        duration={this.settings.animate ? 5.57 : 0}
                        easingFn={(n) => getCurve(2 * n)}
                        suffix="%"
                        autoAnimate
                        autoAnimateDelay={100}
                        class="text-3xl font-semibold"
                    ></CountUp>
                    <Progress
                        value={progress()}
                        class="mx-auto my-3 [&>div]:h-2.5 [&>div]:bg-transparent"
                    ></Progress>
                    <p>Done.</p>
                </div>
            </div>
        );
    }
}
