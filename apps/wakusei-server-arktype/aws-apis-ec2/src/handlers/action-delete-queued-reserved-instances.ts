import { os } from '@orpc/server'
import { type } from 'arktype'
import { ReservationIdSchema } from '../components'

export const getActionDeleteQueuedReservedInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteQueuedReservedInstances',
    description: 'Deletes the queued purchases for the specified Reserved Instances.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      ReservedInstancesId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type(ReservationIdSchema).and('unknown')).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
      ),
      Action: type("'DeleteQueuedReservedInstances'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'DeleteQueuedReservedInstances'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
