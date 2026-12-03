import { os } from '@orpc/server'
import * as z from 'zod'
import { DeregisterRobotResponseSchema } from '../components'

export const postDeregisterRobot = os
  .route({
    method: 'POST',
    path: '/deregisterRobot',
    description:
      '<p>Deregisters a robot.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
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
      robot: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
    }),
  )
  .output(DeregisterRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
