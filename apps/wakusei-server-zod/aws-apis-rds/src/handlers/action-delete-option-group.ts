import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteOptionGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteOptionGroup',
    description: 'Deletes an existing option group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OptionGroupName: z.string(),
      Action: z.literal('DeleteOptionGroup'),
      Version: z.literal('2014-10-31'),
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
  .input(z.object({ Action: z.literal('DeleteOptionGroup'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
