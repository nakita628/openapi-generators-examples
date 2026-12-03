import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const relationRouter = t.router({
  getRelationUsage: t.procedure
    .input(v.partial(v.object({ subject_taxon: v.string(), evidence: v.string() })))
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsageBetweenSubjectCategoryObjectCategory: t.procedure
    .input(
      v.object({
        subject_category: v.string(),
        object_category: v.string(),
        subject_taxon: v.optional(v.string()),
        evidence: v.optional(v.string()),
      }),
    )
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsagePivot: t.procedure
    .input(v.partial(v.object({ subject_taxon: v.string(), evidence: v.string() })))
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsagePivotLabel: t.procedure
    .input(v.partial(v.object({ subject_taxon: v.string(), evidence: v.string() })))
    .output(v.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
