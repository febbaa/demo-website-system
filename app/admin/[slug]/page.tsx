import AdminClient from "./AdminClient"

type PageProps = {
    params: Promise<{ slug: string }>
}

export default async function Page({ params }: PageProps) {
    const { slug } = await params

    return <AdminClient slug={slug} />
}
