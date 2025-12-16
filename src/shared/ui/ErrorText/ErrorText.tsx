type Props = {
  children: string;
  visible?: boolean;
};

export function ErrorText({ children, visible }: Props) {
  if (!visible) return null;

  return <span className="text-red-500 text-sm">{children}</span>;
}
