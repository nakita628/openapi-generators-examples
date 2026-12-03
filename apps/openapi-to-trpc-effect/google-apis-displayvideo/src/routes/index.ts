import { initTRPC } from '@trpc/server'
import { downloadRouter } from './download'
import { mediaRouter } from './media'
import { v2Router } from './v2'

const t = initTRPC.create()

export const appRouter = t.router({ download: downloadRouter, media: mediaRouter, v2: v2Router })
