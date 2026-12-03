import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteFleetResponseSchema } from '../components'

export const postDeleteFleet = os
  .route({
    method: 'POST',
    path: '/deleteFleet',
    description:
      '<p>Deletes a fleet.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      fleet: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    }),
  )
  .output(DeleteFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
