import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeSimulationApplicationResponseSchema } from '../components'

export const postDescribeSimulationApplication = os
  .route({
    method: 'POST',
    path: '/describeSimulationApplication',
    description: 'Describes a simulation application.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      application: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The application information for the simulation application.' }),
      applicationVersion: z
        .string()
        .regex(/(\$LATEST)|[0-9]*/)
        .min(1)
        .max(255)
        .meta({ description: 'The version of the simulation application to describe.' })
        .exactOptional(),
    }),
  )
  .output(DescribeSimulationApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
