import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        fields: TypesFieldsSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        include_defaults: v.optional(v.boolean(), false),
      }),
    )
    .output(v.record(v.string(), IndicesGetFieldMappingTypeFieldMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapping: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), IndicesGetMappingIndexMappingRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
