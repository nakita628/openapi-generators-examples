import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ClientAuthenticationTypeSchema,
  DescribeClientAuthenticationSettingsResultSchema,
  DirectoryIdSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings',
    description:
      'Retrieves information about the type of client authentication for the specified directory, if the type is specified. If no type is specified, information about all client authentication types that are supported for the specified directory is retrieved. Currently, only <code>SmartCard</code> is supported. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      DirectoryId: type(DirectoryIdSchema).and(
        type('unknown').describe(
          'The identifier of the directory for which to retrieve information.',
        ),
      ),
      'Type?': type(ClientAuthenticationTypeSchema).and(
        type('unknown').describe(
          'The type of client authentication for which to retrieve information. If no type is specified, a list of all client authentication types that are supported for the specified directory is retrieved.',
        ),
      ),
    }),
  )
  .output(DescribeClientAuthenticationSettingsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
