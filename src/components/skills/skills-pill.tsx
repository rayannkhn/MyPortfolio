import { FC, SVGProps } from "react";

export type SkillPillProps = {
  name: string;
  icon: FC<SVGProps<SVGSVGElement>>;
};

export default function SkillPill(props: SkillPillProps) {
  const { name, icon: Icon } = props;
  return (
    <div className="flex w-max items-center gap-2 overflow-hidden rounded-lg border border-accent/20 bg-white/60 backdrop-blur-sm px-4 py-3 text-sm shadow-sm transition-all duration-300 hover:scale-105 hover:border-accent hover:shadow-md hover:shadow-accent/10 dark:bg-zinc-900/60 sm:text-base md:px-6 md:py-3 md:text-lg cursor-default select-none">
      <Icon className="h-5 w-5 sm:h-8 sm:w-8" />
      <span className="font-medium">{name}</span>
    </div>
  );
}
