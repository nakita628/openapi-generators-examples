import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeletePlatformVersion = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePlatformVersion',
    description: 'Deletes the specified version of a custom platform.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PlatformArn: v.optional(v.string()),
      Action: v.literal('DeletePlatformVersion'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeletePlatformVersion = os
  .route({
    method: 'POST',
    path: '/#Action=DeletePlatformVersion',
    description: 'Deletes the specified version of a custom platform.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeletePlatformVersion'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
