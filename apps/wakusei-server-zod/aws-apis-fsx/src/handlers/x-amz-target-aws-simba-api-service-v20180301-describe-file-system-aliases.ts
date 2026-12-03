import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
