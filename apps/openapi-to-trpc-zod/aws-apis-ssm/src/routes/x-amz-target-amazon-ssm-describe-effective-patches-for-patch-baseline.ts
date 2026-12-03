import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaselineIdSchema,
  DescribeEffectivePatchesForPatchBaselineResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaseline: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        BaselineId: z.intersection(
          BaselineIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the patch baseline to retrieve the effective patches for.',
            }),
        ),
      }),
    )
    .output(DescribeEffectivePatchesForPatchBaselineResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
