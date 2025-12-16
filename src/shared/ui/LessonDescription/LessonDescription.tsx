type Props = {
  text: string;
};

export function LessonDescription({ text }: Props) {
  return <p className="mb-4 mt-4 text-black">{text}</p>;
}
