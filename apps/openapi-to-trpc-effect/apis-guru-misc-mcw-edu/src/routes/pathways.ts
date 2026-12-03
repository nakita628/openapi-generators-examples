import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const pathwaysRouter = t.router({
  getPathwaysDiagramsSearchSearchString: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ searchString: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPathwaysDiagramsForCategoryCategory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
