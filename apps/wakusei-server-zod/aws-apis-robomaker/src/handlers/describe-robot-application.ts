import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeRobotApplicationResponseSchema } from '../components'

export const postDescribeRobotApplication = os
  .route({
    method: 'POST',
    path: '/describeRobotApplication',
    description: 'Describes a robot application.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      application: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
      applicationVersion: z
        .string()
        .regex(/(\$LATEST)|[0-9]*/)
        .min(1)
        .max(255)
        .meta({ description: 'The version of the robot application to describe.' })
        .exactOptional(),
    }),
  )
  .output(DescribeRobotApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
