import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionRemoveTagsFromResource = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveTagsFromResource',
    description: 'Removes metadata tags from an Amazon DocumentDB resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceName: v.string(),
      TagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
      Action: v.literal('RemoveTagsFromResource'),
      Version: v.literal('2014-10-31'),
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
  .input(
    v.object({ Action: v.literal('RemoveTagsFromResource'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
