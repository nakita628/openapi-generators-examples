import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFileSystemsResponseSchema, FileSystemIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemsRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystems: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FileSystemIds: z
          .intersection(
            FileSystemIdsSchema,
            z
              .any()
              .meta({
                description:
                  'IDs of the file systems whose descriptions you want to retrieve (String).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFileSystemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
