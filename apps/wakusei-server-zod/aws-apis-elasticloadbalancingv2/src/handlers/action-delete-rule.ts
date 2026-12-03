import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteRule = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRule',
    description: "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      RuleArn: z.string(),
      Action: z.literal('DeleteRule'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteRule = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteRule',
    description: "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteRule'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
