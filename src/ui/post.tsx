export default function Post(props: { title: string, content: string }) {
    console.log(props);
    const { title, content } = props;
    return (
        <li key={title}>
            <h2 className="font-extrabold text-2xl">{title}</h2>
            <p className="text-zinc-600 dark:text-zinc-400">{content}</p>
        </li>
    )
}