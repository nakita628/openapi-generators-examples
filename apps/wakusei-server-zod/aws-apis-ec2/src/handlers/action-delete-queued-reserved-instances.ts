import { os } from '@orpc/server'
import * as z from 'zod'
import { ReservationIdSchema } from '../components'

export const getActionDeleteQueuedReservedInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteQueuedReservedInstances',
    description: 'Deletes the queued purchases for the specified Reserved Instances.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ReservedInstancesId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(ReservationIdSchema, z.any())).min(1).max(100),
      ),
      Action: z.literal('DeleteQueuedReservedInstances'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteQueuedReservedInstances = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteQueuedReservedInstances',
    description: 'Deletes the queued purchases for the specified Reserved Instances.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteQueuedReservedInstances'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
