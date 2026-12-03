import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IndicesForcemergeTypesForceMergeResponseBodySchema,
  TypesExpandWildcardsSchema,
} from '../components'

const t = initTRPC.create()

export const forcemergeRouter = t.router({
  postForcemerge: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        flush: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean()),
        max_num_segments: v.optional(v.number()),
        only_expunge_deletes: v.optional(v.boolean(), false),
        wait_for_completion: v.optional(v.boolean(), true),
      }),
    )
    .output(IndicesForcemergeTypesForceMergeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
