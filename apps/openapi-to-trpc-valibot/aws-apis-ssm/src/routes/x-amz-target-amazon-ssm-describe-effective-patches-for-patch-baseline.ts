import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaselineIdSchema,
  DescribeEffectivePatchesForPatchBaselineResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaseline: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        BaselineId: v.intersect([
          BaselineIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the patch baseline to retrieve the effective patches for.'),
          ),
        ]),
      }),
    )
    .output(DescribeEffectivePatchesForPatchBaselineResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
