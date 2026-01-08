import * as Progress from "@radix-ui/react-progress";

type ProgressBarProps = {
  value: number;
  max: number;
  indicatorColorClass?: string;
  rootColorClass?: string;
};

export default function ProgressBar({
  value,
  max,
  indicatorColorClass,
  rootColorClass,
}: ProgressBarProps) {
  return (
    <Progress.Root
      value={value}
      max={max}
      className={`relative h-2 w-full ${
        rootColorClass ? rootColorClass : "bg-accent/30"
      } translate-z-0 overflow-hidden rounded-lg`}
    >
      <Progress.Indicator
        className={`${
          indicatorColorClass ? indicatorColorClass : "bg-accent"
        } h-full w-full rounded-l-lg transition-transform duration-500 ease-in-out`}
        style={{ transform: `translateX(-${100 - (value / max) * 100}%)` }}
      />
    </Progress.Root>
  );
}
