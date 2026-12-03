import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IndicesForcemergeTypesForceMergeResponseBodySchema,
  TypesExpandWildcardsSchema,
} from '../components'

const t = initTRPC.create()

export const forcemergeRouter = t.router({
  postForcemerge: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        flush: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        max_num_segments: z.number().exactOptional(),
        only_expunge_deletes: z.boolean().default(false).exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(IndicesForcemergeTypesForceMergeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
