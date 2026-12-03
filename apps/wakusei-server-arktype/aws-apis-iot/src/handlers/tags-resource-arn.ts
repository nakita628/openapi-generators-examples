import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags#resourceArn',
    description:
      '<p>Lists the tags (metadata) you have assigned to the resource.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTagsForResource</a> action.</p>',
    successDescription: 'Success',
  })
  .input(type({ resourceArn: type('string'), 'nextToken?': type('string') }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
