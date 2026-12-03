import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FacetsSchema } from '../components'

const t = initTRPC.create()

export const facetsRouter = t.router({
  getFacetsFacets: t.procedure
    .input(
      z.object({
        facets: z.string().nullable().default('/'),
        query: z.string().exactOptional(),
        locale: z.string().nullable().exactOptional(),
        hideUnavailableItems: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(FacetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
