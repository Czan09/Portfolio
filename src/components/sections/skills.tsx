import { 
  ReactIcon, 
  JavaScriptIcon, 
  HtmlIcon, 
  CssIcon, 
  FirebaseIcon, 
  GitIcon, 
  TailwindIcon,
  FlutterIcon
} from "@/components/icons";

const skills = [
  { name: 'React.js', icon: <ReactIcon className="h-12 w-12" /> },
  { name: 'JavaScript', icon: <JavaScriptIcon className="h-12 w-12" /> },
  { name: 'HTML5', icon: <HtmlIcon className="h-12 w-12" /> },
  { name: 'CSS3', icon: <CssIcon className="h-12 w-12" /> },
  { name: 'Firebase', icon: <FirebaseIcon className="h-12 w-12" /> },
  { name: 'Git', icon: <GitIcon className="h-12 w-12" /> },
  { name: 'Tailwind CSS', icon: <TailwindIcon className="h-12 w-12" /> },
  { name: 'Flutter', icon: <FlutterIcon className="h-12 w-12" /> },
];

export function SkillsSection() {
  return (
    <section id="skills" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Technical Skills</h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A collection of technologies and tools I'm proficient with. I'm always excited to learn more.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 py-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
          {skills.map((skill) => (
            <div key={skill.name} className="group flex flex-col items-center justify-center gap-2 p-4 rounded-lg transition-all hover:bg-card">
              <div className="text-foreground/80 transition-transform duration-300 group-hover:scale-110 group-hover:text-primary">
                {skill.icon}
              </div>
              <p className="text-sm font-medium text-center">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
