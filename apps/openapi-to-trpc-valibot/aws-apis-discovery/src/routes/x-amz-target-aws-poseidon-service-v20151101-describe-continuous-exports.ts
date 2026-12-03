import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ContinuousExportIdsSchema, DescribeContinuousExportsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExports: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          exportIds: v.intersect([
            ContinuousExportIdsSchema,
            v.pipe(v.any(), v.description('The unique IDs assigned to the exports.')),
          ]),
        }),
      ),
    )
    .output(DescribeContinuousExportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
