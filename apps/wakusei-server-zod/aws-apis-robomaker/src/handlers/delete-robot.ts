import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteRobotResponseSchema } from '../components'

export const postDeleteRobot = os
  .route({
    method: 'POST',
    path: '/deleteRobot',
    description:
      '<p>Deletes a robot.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      robot: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
    }),
  )
  .output(DeleteRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
