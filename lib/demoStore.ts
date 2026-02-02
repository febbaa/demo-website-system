export type DemoData = {
    name: string
    tagline: string
    expiredAt: number
    adminToken: string
}

export const demoStore: Record<string, DemoData> = {}
