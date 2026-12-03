import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema } from '../components'

export const getTagsArn = os
  .route({
    method: 'GET',
    path: '/tags#arn',
    description: 'Lists the tags applied to an Amazon Chime SDK meeting resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      arn: type('string')
        .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
