import { os } from '@orpc/server'
import * as z from 'zod'
import { ListComponentsResponseSchema, ResourceGroupNameSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListComponents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListComponents',
    description: 'Lists the auto-grouped, standalone, and custom components of the application.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceGroupName: z.intersection(
        ResourceGroupNameSchema,
        z.any().meta({ description: 'The name of the resource group.' }),
      ),
    }),
  )
  .output(ListComponentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
