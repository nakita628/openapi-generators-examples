import { os } from '@orpc/server'
import * as z from 'zod'
import { TagKeySchema } from '../components'

export const getActionUntagResource = os
  .route({
    method: 'GET',
    path: '/#Action=UntagResource',
    description: 'Removes one or more tags from the specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceARN: z.string().min(1).max(1024),
      TagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema),
      ),
      Action: z.literal('UntagResource'),
      Version: z.literal('2010-08-01'),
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
  .input(z.object({ Action: z.literal('UntagResource'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
