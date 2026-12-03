import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomerNodeEndpointSchema } from '../components'

export const getActionStartMigration = os
  .route({
    method: 'GET',
    path: '/#Action=StartMigration',
    description: 'Start the migration of data.',
    successDescription: 'Success',
  })
  .input(
    type({
      ReplicationGroupId: type('string'),
      CustomerNodeEndpointList: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CustomerNodeEndpointSchema).array(),
      ),
      Action: type("'StartMigration'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStartMigration = os
  .route({
    method: 'POST',
    path: '/#Action=StartMigration',
    description: 'Start the migration of data.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'StartMigration'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
