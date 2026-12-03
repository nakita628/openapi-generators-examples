import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntityFacetsResponseSchema, JsonObjectSchema } from '../components'

const t = initTRPC.create()

export const entityFacetsRouter = t.router({
  getEntityFacets: t.procedure
    .input(z.object({ facet: z.array(z.string()), filter: z.array(z.string()).exactOptional() }))
    .output(EntityFacetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntityFacets: t.procedure
    .input(z.object({ facets: z.array(z.string()), query: JsonObjectSchema.exactOptional() }))
    .output(EntityFacetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
