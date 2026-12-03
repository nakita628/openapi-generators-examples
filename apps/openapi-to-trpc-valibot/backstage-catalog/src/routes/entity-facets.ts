import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntityFacetsResponseSchema, JsonObjectSchema } from '../components'

const t = initTRPC.create()

export const entityFacetsRouter = t.router({
  getEntityFacets: t.procedure
    .input(v.object({ facet: v.array(v.string()), filter: v.optional(v.array(v.string())) }))
    .output(EntityFacetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntityFacets: t.procedure
    .input(v.object({ facets: v.array(v.string()), query: v.optional(JsonObjectSchema) }))
    .output(EntityFacetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
