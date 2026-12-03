import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesIndicesSchema,
  TypesShardsOperationResponseBaseSchema,
} from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  postCacheClear: t.procedure
    .input(
      v.object({
        index: v.optional(TypesIndicesSchema),
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        fielddata: v.optional(v.boolean()),
        fields: v.optional(TypesFieldsSchema),
        ignore_unavailable: v.optional(v.boolean(), false),
        query: v.optional(v.boolean()),
        request: v.optional(v.boolean()),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
