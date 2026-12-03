import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const relationRouter = t.router({
  getRelationUsage: t.procedure
    .input(
      z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
    )
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsageBetweenSubjectCategoryObjectCategory: t.procedure
    .input(
      z.object({
        subject_category: z.string(),
        object_category: z.string(),
        subject_taxon: z.string().exactOptional(),
        evidence: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsagePivot: t.procedure
    .input(
      z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
    )
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsagePivotLabel: t.procedure
    .input(
      z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
    )
    .output(z.array(AssociationResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
