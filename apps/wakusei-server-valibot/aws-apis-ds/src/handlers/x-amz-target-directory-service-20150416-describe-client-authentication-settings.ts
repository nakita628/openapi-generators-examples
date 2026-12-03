import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the directory for which to retrieve information.'),
        ),
      ]),
      Type: v.optional(
        v.intersect([
          ClientAuthenticationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of client authentication for which to retrieve information. If no type is specified, a list of all client authentication types that are supported for the specified directory is retrieved.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeClientAuthenticationSettingsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
