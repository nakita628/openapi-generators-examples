import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const pathwaysRouter = t.router({
  getPathwaysDiagramsSearchSearchString: t.procedure
    .input(z.object({ searchString: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPathwaysDiagramsForCategoryCategory: t.procedure
    .input(z.object({ category: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
