import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonIndicesSchema,
  CommonQueryDslQueryContainerSchema,
  CommonStringOrStringArraySchema,
  CoreFieldCapsFieldCapabilitySchema,
} from '../components'

const t = initTRPC.create()

export const fieldCapsRouter = t.router({
  getFieldCaps: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        fields: v.optional(CommonFieldsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        include_unmapped: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        index_filter: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        indices: CommonIndicesSchema,
        fields: v.record(v.string(), v.record(v.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFieldCaps: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        fields: v.optional(CommonFieldsSchema),
        ignore_unavailable: v.optional(v.boolean()),
        include_unmapped: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        index_filter: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(
      v.object({
        indices: CommonIndicesSchema,
        fields: v.record(v.string(), v.record(v.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
