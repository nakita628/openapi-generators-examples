import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomerNodeEndpointSchema } from '../components'

export const getActionStartMigration = os
  .route({
    method: 'GET',
    path: '/#Action=StartMigration',
    description: 'Start the migration of data.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReplicationGroupId: z.string(),
      CustomerNodeEndpointList: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CustomerNodeEndpointSchema),
      ),
      Action: z.literal('StartMigration'),
      Version: z.literal('2015-02-02'),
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
  .input(z.object({ Action: z.literal('StartMigration'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
