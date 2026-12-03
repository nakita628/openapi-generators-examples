import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetListElementsResultSchema, NoDashIdentifierSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetListElements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetListElements',
    description: ' Gets all the elements in the specified list. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      name: type(NoDashIdentifierSchema).and(type('unknown').describe(' The name of the list. ')),
    }),
  )
  .output(GetListElementsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
