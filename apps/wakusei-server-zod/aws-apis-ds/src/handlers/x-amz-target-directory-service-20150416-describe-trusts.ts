import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeTrustsResultSchema, DirectoryIdSchema, TrustIdsSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DescribeTrusts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeTrusts',
    description:
      '<p>Obtains information about the trust relationships for this account.</p> <p>If no input parameters are provided, such as DirectoryId or TrustIds, this request describes all the trust relationships belonging to the account.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DirectoryId: z
        .intersection(
          DirectoryIdSchema,
          z
            .any()
            .meta({
              description:
                'The Directory ID of the Amazon Web Services directory that is a part of the requested trust relationship.',
            }),
        )
        .exactOptional(),
      TrustIds: z
        .intersection(
          TrustIdsSchema,
          z
            .any()
            .meta({
              description:
                '<p>A list of identifiers of the trust relationships for which to obtain the information. If this member is null, all trust relationships that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeTrustsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
