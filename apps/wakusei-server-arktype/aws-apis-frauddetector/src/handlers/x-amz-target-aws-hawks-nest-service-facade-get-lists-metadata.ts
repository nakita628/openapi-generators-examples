import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'name?': type(NoDashIdentifierSchema).and(
        type('unknown').describe(' The name of the list. '),
      ),
    }),
  )
  .output(GetListsMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
