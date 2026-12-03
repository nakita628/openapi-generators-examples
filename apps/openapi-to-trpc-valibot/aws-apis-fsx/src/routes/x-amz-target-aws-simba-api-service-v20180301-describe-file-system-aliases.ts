import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClientRequestTokenSchema,
  DescribeFileSystemAliasesResponseSchema,
  FileSystemIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliasesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliases: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ClientRequestToken: v.optional(ClientRequestTokenSchema),
        FileSystemId: v.intersect([
          FileSystemIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the file system to return the associated DNS aliases for (String).',
            ),
          ),
        ]),
      }),
    )
    .output(DescribeFileSystemAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
