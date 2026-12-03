import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeFleetResponseSchema } from '../components'

export const postDescribeFleet = os
  .route({
    method: 'POST',
    path: '/describeFleet',
    description:
      '<p>Describes a fleet.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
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
  .output(DescribeFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
