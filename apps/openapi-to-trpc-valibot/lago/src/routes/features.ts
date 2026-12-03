import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FeatureBaseInputSchema,
  FeatureCreateInputSchema,
  FeatureSchema,
  FeaturesPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const featuresRouter = t.router({
  getFeatures: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          search_term: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
        }),
      ),
    )
    .output(FeaturesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeatures: t.procedure
    .input(FeatureCreateInputSchema)
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeaturesCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) }))
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeaturesCode: t.procedure
    .input(
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
        feature: FeatureBaseInputSchema,
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeaturesCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) }))
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeaturesCodePrivilegesPrivilegeCode: t.procedure
    .input(
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
        privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
