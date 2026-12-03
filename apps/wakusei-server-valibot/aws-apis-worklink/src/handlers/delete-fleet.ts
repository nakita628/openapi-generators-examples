import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteFleetResponseSchema } from '../components'

export const postDeleteFleet = os
  .route({
    method: 'POST',
    path: '/deleteFleet',
    description: 'Deletes a fleet. Prevents users from accessing previously associated websites. ',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
    }),
  )
  .output(DeleteFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
