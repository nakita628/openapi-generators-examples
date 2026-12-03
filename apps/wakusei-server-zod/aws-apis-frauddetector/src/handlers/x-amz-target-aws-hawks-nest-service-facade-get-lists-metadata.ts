import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      name: z
        .intersection(
          NoDashIdentifierSchema,
          z.any().meta({ description: ' The name of the list. ' }),
        )
        .exactOptional(),
    }),
  )
  .output(GetListsMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
