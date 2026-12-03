import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionRemoveTagsFromResource = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveTagsFromResource',
    description: 'Removes metadata tags from an Amazon DocumentDB resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceName: z.string(),
      TagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      ),
      Action: z.literal('RemoveTagsFromResource'),
      Version: z.literal('2014-10-31'),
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
    z.object({ Action: z.literal('RemoveTagsFromResource'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
