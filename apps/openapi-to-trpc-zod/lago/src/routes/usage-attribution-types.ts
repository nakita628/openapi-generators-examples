import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  UsageAttributionTypeBaseInputSchema,
  UsageAttributionTypeCreateInputSchema,
  UsageAttributionTypeRoleEnumSchema,
  UsageAttributionTypeSchema,
  UsageAttributionTypesPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const usageAttributionTypesRouter = t.router({
  getUsageAttributionTypes: t.procedure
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
        role: UsageAttributionTypeRoleEnumSchema.exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['team'] })
          .exactOptional(),
      }),
    )
    .output(UsageAttributionTypesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageAttributionTypes: t.procedure
    .input(UsageAttributionTypeCreateInputSchema)
    .output(UsageAttributionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageAttributionTypesCode: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['team'] }) }))
    .output(UsageAttributionTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsageAttributionTypesCode: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['team'] }),
        usage_attribution_type: UsageAttributionTypeBaseInputSchema,
      }),
    )
    .output(UsageAttributionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageAttributionTypesCode: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['team'] }) }))
    .output(UsageAttributionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
