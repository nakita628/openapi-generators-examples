import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagKeySchema } from '../components'

export const getActionUntagResource = os
  .route({
    method: 'GET',
    path: '/#Action=UntagResource',
    description: 'Removes one or more tags from the specified resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
      Action: type("'UntagResource'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUntagResource = os
  .route({
    method: 'POST',
    path: '/#Action=UntagResource',
    description: 'Removes one or more tags from the specified resource.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'UntagResource'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
