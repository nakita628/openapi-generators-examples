import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ClientRequestTokenSchema,
  DescribeFileSystemAliasesResponseSchema,
  FileSystemIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliasesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliases: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
        FileSystemId: z.intersection(
          FileSystemIdSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the file system to return the associated DNS aliases for (String).',
            }),
        ),
      }),
    )
    .output(DescribeFileSystemAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
