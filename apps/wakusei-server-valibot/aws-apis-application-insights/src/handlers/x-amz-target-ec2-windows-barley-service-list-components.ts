import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListComponentsResponseSchema, ResourceGroupNameSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListComponents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListComponents',
    description: 'Lists the auto-grouped, standalone, and custom components of the application.',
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
  .output(ListComponentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
