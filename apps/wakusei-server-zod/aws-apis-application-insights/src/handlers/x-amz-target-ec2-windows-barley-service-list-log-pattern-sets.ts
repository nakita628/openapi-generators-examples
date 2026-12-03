import { os } from '@orpc/server'
import * as z from 'zod'
import { ListLogPatternSetsResponseSchema, ResourceGroupNameSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListLogPatternSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets',
    description: 'Lists the log pattern sets in the specific application.',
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
  .output(ListLogPatternSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
