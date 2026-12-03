import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteOptionGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteOptionGroup',
    description: 'Deletes an existing option group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      OptionGroupName: v.string(),
      Action: v.literal('DeleteOptionGroup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteOptionGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteOptionGroup',
    description: 'Deletes an existing option group.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteOptionGroup'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
