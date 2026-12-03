import { os } from '@orpc/server'
import * as z from 'zod'
import { GetListElementsResultSchema, NoDashIdentifierSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetListElements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetListElements',
    description: ' Gets all the elements in the specified list. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      name: z.intersection(
        NoDashIdentifierSchema,
        z.any().meta({ description: ' The name of the list. ' }),
      ),
    }),
  )
  .output(GetListElementsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
