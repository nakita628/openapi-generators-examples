import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FacetsSchema } from '../components'

const t = initTRPC.create()

export const facetsRouter = t.router({
  getFacetsFacets: t.procedure
    .input(
      v.object({
        facets: v.optional(v.nullable(v.string()), '/'),
        query: v.optional(v.string()),
        locale: v.optional(v.nullable(v.string())),
        hideUnavailableItems: v.optional(v.boolean(), false),
      }),
    )
    .output(FacetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
