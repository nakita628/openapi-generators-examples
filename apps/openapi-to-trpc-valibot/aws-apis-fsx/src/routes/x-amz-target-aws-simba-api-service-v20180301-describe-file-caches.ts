import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeFileCachesResponseSchema, FileCacheIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCachesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCaches: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          FileCacheIds: v.intersect([
            FileCacheIdsSchema,
            v.pipe(
              v.any(),
              v.description('IDs of the caches whose descriptions you want to retrieve (String).'),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeFileCachesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
