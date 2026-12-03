import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ClientRequestTokenSchema,
  DescribeFileSystemAliasesResponseSchema,
  FileSystemIdSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeFileSystemAliases',
    description:
      'Returns the DNS aliases that are associated with the specified Amazon FSx for Windows File Server file system. A history of all DNS aliases that have been associated with and disassociated from the file system is available in the list of <a>AdministrativeAction</a> provided in the <a>DescribeFileSystems</a> operation response.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
