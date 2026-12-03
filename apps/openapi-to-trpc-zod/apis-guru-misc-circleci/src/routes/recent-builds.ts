import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BuildsSchema } from '../components'

const t = initTRPC.create()

export const recentBuildsRouter = t.router({
  getRecentBuilds: t.procedure
    .input(
      z.object({
        limit: z.int().max(100).default(30).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(BuildsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
