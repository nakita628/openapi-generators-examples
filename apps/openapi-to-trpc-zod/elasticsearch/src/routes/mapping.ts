import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetMappingIndexMappingRecordSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
} from '../components'

const t = initTRPC.create()

export const mappingRouter = t.router({
  getMappingFieldFields: t.procedure
    .input(
      z.object({
        fields: TypesFieldsSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        include_defaults: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetFieldMappingTypeFieldMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapping: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetMappingIndexMappingRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
