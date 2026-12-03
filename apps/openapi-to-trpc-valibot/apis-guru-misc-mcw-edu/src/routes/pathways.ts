import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const pathwaysRouter = t.router({
  getPathwaysDiagramsSearchSearchString: t.procedure
    .input(v.object({ searchString: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPathwaysDiagramsForCategoryCategory: t.procedure
    .input(v.object({ category: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
