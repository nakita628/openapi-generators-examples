import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeFileSystemsResponseSchema, FileSystemIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemsRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystems: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          FileSystemIds: v.intersect([
            FileSystemIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                'IDs of the file systems whose descriptions you want to retrieve (String).',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeFileSystemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
