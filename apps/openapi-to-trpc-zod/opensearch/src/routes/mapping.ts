import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonIndicesSchema,
  CommonStringOrStringArraySchema,
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetMappingIndexMappingRecordSchema,
} from '../components'

const t = initTRPC.create()

export const mappingRouter = t.router({
  getMapping: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        index: CommonIndicesSchema.exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetMappingIndexMappingRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMappingFieldFields: t.procedure
    .input(
      z.object({
        fields: CommonFieldsSchema,
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        include_defaults: z.boolean().exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetFieldMappingTypeFieldMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
