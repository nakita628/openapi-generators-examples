import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const searchSuggestRouter = t.router({
  getSearchSuggest: t.procedure
    .input(
      v.object({
        q: v.string(),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
