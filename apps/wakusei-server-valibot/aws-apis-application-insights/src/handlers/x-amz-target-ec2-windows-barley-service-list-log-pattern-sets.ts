import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListLogPatternSetsResponseSchema, ResourceGroupNameSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListLogPatternSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets',
    description: 'Lists the log pattern sets in the specific application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceGroupName: v.intersect([
        ResourceGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the resource group.')),
      ]),
    }),
  )
  .output(ListLogPatternSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
