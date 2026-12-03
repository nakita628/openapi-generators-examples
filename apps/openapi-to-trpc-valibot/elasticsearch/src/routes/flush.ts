import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TypesExpandWildcardsSchema, TypesShardsOperationResponseBaseSchema } from '../components'

const t = initTRPC.create()

export const flushRouter = t.router({
  getFlush: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        force: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        wait_if_ongoing: v.optional(v.boolean(), true),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlush: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        force: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        wait_if_ongoing: v.optional(v.boolean(), true),
      }),
    )
    .output(TypesShardsOperationResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
