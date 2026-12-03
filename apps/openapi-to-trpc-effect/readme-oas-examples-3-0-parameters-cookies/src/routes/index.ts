import { initTRPC } from '@trpc/server'
import { postRouter } from './post'

const t = initTRPC.create()

export const appRouter = t.router({ post: postRouter })
