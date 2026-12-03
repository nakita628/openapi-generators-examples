import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DirectoryId: v.optional(
        v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Directory ID of the Amazon Web Services directory that is a part of the requested trust relationship.',
            ),
          ),
        ]),
      ),
      TrustIds: v.optional(
        v.intersect([
          TrustIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of identifiers of the trust relationships for which to obtain the information. If this member is null, all trust relationships that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeTrustsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
