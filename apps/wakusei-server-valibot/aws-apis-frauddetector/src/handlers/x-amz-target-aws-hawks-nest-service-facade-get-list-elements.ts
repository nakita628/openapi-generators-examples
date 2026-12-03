import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetListElementsResultSchema, NoDashIdentifierSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetListElements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetListElements',
    description: ' Gets all the elements in the specified list. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      name: v.intersect([
        NoDashIdentifierSchema,
        v.pipe(v.any(), v.description(' The name of the list. ')),
      ]),
    }),
  )
  .output(GetListElementsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
