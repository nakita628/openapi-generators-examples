import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionRemoveTagsFromResource = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveTagsFromResource',
    description: 'Removes metadata tags from an Amazon DocumentDB resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceName: type('string'),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      Action: type("'RemoveTagsFromResource'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveTagsFromResource = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveTagsFromResource',
    description: 'Removes metadata tags from an Amazon DocumentDB resource.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RemoveTagsFromResource'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
