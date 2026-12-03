import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
    }),
  )
  .output(DeleteFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
