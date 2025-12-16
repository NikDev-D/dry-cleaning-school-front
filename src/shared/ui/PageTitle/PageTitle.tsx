type Props = {
  children: string;
};

export function PageTitle({ children }: Props) {
  return (
    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-5">
      {children}
    </h1>
  );
}
