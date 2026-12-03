import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

export const getActionDeleteTags = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTags',
    description: 'Deletes the specified tags.',
    successDescription: 'Success',
  })
  .input(
    type({
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      Action: type("'DeleteTags'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTags = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTags',
    description: 'Deletes the specified tags.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTags'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
