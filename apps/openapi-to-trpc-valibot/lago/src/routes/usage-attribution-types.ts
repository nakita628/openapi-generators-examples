import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          role: UsageAttributionTypeRoleEnumSchema,
          search_term: v.pipe(v.string(), v.metadata({ examples: ['team'] })),
        }),
      ),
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
    .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) }))
    .output(UsageAttributionTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsageAttributionTypesCode: t.procedure
    .input(
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['team'] })),
        usage_attribution_type: UsageAttributionTypeBaseInputSchema,
      }),
    )
    .output(UsageAttributionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageAttributionTypesCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) }))
    .output(UsageAttributionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
