import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags#resourceArn',
    description:
      '<p>Lists the tags (metadata) you have assigned to the resource.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTagsForResource</a> action.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ resourceArn: v.string(), nextToken: v.optional(v.string()) }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
