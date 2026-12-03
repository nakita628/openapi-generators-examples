import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CompareInputSchema,
  SimResultSchema,
  SufficiencyOutputSchema,
  SufficiencyPostInputSchema,
} from '../components'

const t = initTRPC.create()

export const simRouter = t.router({
  getSimCompare: t.procedure
    .input(
      v.object({
        is_feature_set: v.optional(v.boolean(), true),
        metric: v.optional(
          v.picklist(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik']),
          'phenodigm',
        ),
        ref_id: v.optional(v.array(v.string()), []),
        query_id: v.optional(v.array(v.string()), []),
      }),
    )
    .output(SimResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCompare: t.procedure
    .input(CompareInputSchema)
    .output(SimResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimScore: t.procedure
    .input(
      v.object({
        id: v.optional(v.array(v.string())),
        absent_id: v.optional(v.array(v.string()), []),
      }),
    )
    .output(SufficiencyOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimScore: t.procedure
    .input(SufficiencyPostInputSchema)
    .output(SufficiencyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimSearch: t.procedure
    .input(
      v.object({
        is_feature_set: v.optional(v.boolean(), true),
        metric: v.optional(
          v.picklist(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik']),
          'phenodigm',
        ),
        id: v.optional(v.array(v.string()), []),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        taxon: v.optional(v.string()),
      }),
    )
    .output(SimResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
