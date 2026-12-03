import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        include_unmapped: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: CommonIndicesSchema,
        fields: z.record(z.string(), z.record(z.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFieldCaps: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        include_unmapped: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: CommonIndicesSchema,
        fields: z.record(z.string(), z.record(z.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
