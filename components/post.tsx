interface Props {
  content: string;
}
export function Post({ content }: Props) {
  return (
    <li className="grid h-80 place-items-center rounded bg-secondary p-4 text-6xl">
      {content}
    </li>
  );
}
