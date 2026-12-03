import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFileCachesResponseSchema, FileCacheIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCachesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCaches: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FileCacheIds: z
          .intersection(
            FileCacheIdsSchema,
            z
              .any()
              .meta({
                description: 'IDs of the caches whose descriptions you want to retrieve (String).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFileCachesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
