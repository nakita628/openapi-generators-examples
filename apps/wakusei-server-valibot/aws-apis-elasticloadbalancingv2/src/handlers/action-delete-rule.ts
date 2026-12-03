import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteRule = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRule',
    description: "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      RuleArn: v.string(),
      Action: v.literal('DeleteRule'),
      Version: v.literal('2015-12-01'),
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
  .input(v.object({ Action: v.literal('DeleteRule'), Version: v.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
