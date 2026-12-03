import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        is_feature_set: z.boolean().default(true).exactOptional(),
        metric: z
          .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
          .default('phenodigm')
          .exactOptional(),
        ref_id: z.array(z.string()).default([]).exactOptional(),
        query_id: z.array(z.string()).default([]).exactOptional(),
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
      z.object({
        id: z.array(z.string()).exactOptional(),
        absent_id: z.array(z.string()).default([]).exactOptional(),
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
      z.object({
        is_feature_set: z.boolean().default(true).exactOptional(),
        metric: z
          .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
          .default('phenodigm')
          .exactOptional(),
        id: z.array(z.string()).default([]).exactOptional(),
        limit: z.int().default(20).exactOptional(),
        taxon: z.string().exactOptional(),
      }),
    )
    .output(SimResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
