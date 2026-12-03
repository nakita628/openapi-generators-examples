import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BannersSchema } from '../components'

const t = initTRPC.create()

export const bannersRouter = t.router({
  getBannersFacets: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        facets: v.optional(v.nullable(v.string()), '/'),
        locale: v.optional(v.nullable(v.string())),
      }),
    )
    .output(BannersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
