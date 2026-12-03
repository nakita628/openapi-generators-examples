import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBInstance',
    description: 'Deletes a previously provisioned instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBInstanceIdentifier: type('string'),
      Action: type("'DeleteDBInstance'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBInstance = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBInstance',
    description: 'Deletes a previously provisioned instance.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteDBInstance'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
