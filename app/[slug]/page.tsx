import Hero from "@/components/Hero"

type PageProps = {
  params: Promise<{ slug: string }>
}

export default async function PublicPage({ params }: PageProps) {
    const { slug } = await params
    
    return (
        <main>
        <Hero slug={slug} />
        </main>
    )
}
