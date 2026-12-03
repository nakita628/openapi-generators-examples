import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MagazinesQueryOrderbySchema, MagazinesSchema, SearchQuerySortSchema } from '../components'

const t = initTRPC.create()

export const magazinesRouter = t.router({
  getMagazines: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        q: z.string().exactOptional(),
        order_by: MagazinesQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
      }),
    )
    .output(MagazinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
