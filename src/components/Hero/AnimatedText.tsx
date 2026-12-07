interface AnimatedTextProps {
  text: string;
  className?: string;
}

export default function AnimatedText({
  text,
  className,
}: AnimatedTextProps) {
  return <div className={className}>{text}</div>;
}
