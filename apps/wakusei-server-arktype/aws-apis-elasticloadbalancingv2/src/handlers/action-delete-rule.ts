import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteRule = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRule',
    description: "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
    successDescription: 'Success',
  })
  .input(
    type({ RuleArn: type('string'), Action: type("'DeleteRule'"), Version: type("'2015-12-01'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteRule = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteRule',
    description: "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteRule'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
