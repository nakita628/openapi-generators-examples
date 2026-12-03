import { os } from '@orpc/server'
import * as v from 'valibot'
import { ReservationIdSchema } from '../components'

export const getActionDeleteQueuedReservedInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteQueuedReservedInstances',
    description: 'Deletes the queued purchases for the specified Reserved Instances.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ReservedInstancesId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([ReservationIdSchema, v.any()])),
        v.minLength(1),
        v.maxLength(100),
      ),
      Action: v.literal('DeleteQueuedReservedInstances'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DeleteQueuedReservedInstances'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
