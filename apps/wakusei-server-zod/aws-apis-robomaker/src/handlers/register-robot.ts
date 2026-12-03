import { os } from '@orpc/server'
import * as z from 'zod'
import { RegisterRobotResponseSchema } from '../components'

export const postRegisterRobot = os
  .route({
    method: 'POST',
    path: '/registerRobot',
    description:
      '<p>Registers a robot with a fleet.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>',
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
  .output(RegisterRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
