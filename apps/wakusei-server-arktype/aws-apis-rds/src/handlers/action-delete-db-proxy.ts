import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteDBProxy = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBProxy',
    description: 'Deletes an existing DB proxy.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBProxyName: type('string'),
      Action: type("'DeleteDBProxy'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBProxy = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBProxy',
    description: 'Deletes an existing DB proxy.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteDBProxy'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
