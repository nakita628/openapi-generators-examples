import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['seats'] })
          .exactOptional(),
      }),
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
    .input(z.object({ code: z.string().meta({ examples: ['seats'] }) }))
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeaturesCode: t.procedure
    .input(
      z.object({ code: z.string().meta({ examples: ['seats'] }), feature: FeatureBaseInputSchema }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeaturesCode: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['seats'] }) }))
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeaturesCodePrivilegesPrivilegeCode: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['seats'] }),
        privilege_code: z.string().meta({ examples: ['max_admins'] }),
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
