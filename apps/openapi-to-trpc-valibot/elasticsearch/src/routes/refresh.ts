import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TypesExpandWildcardsSchema, TypesShardsOperationResponseBaseSchema } from '../components'

const t = initTRPC.create()

export const refreshRouter = t.router({
  getRefresh: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRefresh: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_unavailable: v.optional(v.boolean(), false),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
