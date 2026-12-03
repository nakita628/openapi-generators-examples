import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DirectoryId: z.intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the directory for which to retrieve information.',
          }),
      ),
      Type: z
        .intersection(
          ClientAuthenticationTypeSchema,
          z
            .any()
            .meta({
              description:
                'The type of client authentication for which to retrieve information. If no type is specified, a list of all client authentication types that are supported for the specified directory is retrieved.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeClientAuthenticationSettingsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
