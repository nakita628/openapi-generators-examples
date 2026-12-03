import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagKeySchema } from '../components'

export const getActionUntagResource = os
  .route({
    method: 'GET',
    path: '/#Action=UntagResource',
    description: 'Removes one or more tags from the specified resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      TagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
      ),
      Action: v.literal('UntagResource'),
      Version: v.literal('2010-08-01'),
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
  .input(v.object({ Action: v.literal('UntagResource'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
