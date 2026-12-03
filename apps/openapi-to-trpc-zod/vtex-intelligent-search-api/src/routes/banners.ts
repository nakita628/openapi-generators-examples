import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BannersSchema } from '../components'

const t = initTRPC.create()

export const bannersRouter = t.router({
  getBannersFacets: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        facets: z.string().nullable().default('/'),
        locale: z.string().nullable().exactOptional(),
      }),
    )
    .output(BannersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
