import { os } from '@orpc/server'
import * as v from 'valibot'
import { CustomerNodeEndpointSchema } from '../components'

export const getActionStartMigration = os
  .route({
    method: 'GET',
    path: '/#Action=StartMigration',
    description: 'Start the migration of data.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ReplicationGroupId: v.string(),
      CustomerNodeEndpointList: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CustomerNodeEndpointSchema),
      ),
      Action: v.literal('StartMigration'),
      Version: v.literal('2015-02-02'),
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
  .input(v.object({ Action: v.literal('StartMigration'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
