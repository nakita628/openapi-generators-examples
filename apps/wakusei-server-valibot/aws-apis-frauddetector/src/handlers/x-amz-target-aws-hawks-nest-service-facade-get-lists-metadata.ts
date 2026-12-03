import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetListsMetadataResultSchema, NoDashIdentifierSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetListsMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetListsMetadata',
    description:
      ' Gets the metadata of either all the lists under the account or the specified list. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      name: v.optional(
        v.intersect([
          NoDashIdentifierSchema,
          v.pipe(v.any(), v.description(' The name of the list. ')),
        ]),
      ),
    }),
  )
  .output(GetListsMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
