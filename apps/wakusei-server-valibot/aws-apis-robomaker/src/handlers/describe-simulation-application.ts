import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeSimulationApplicationResponseSchema } from '../components'

export const postDescribeSimulationApplication = os
  .route({
    method: 'POST',
    path: '/describeSimulationApplication',
    description: 'Describes a simulation application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The application information for the simulation application.'),
      ),
      applicationVersion: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/(\$LATEST)|[0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The version of the simulation application to describe.'),
        ),
      ),
    }),
  )
  .output(DescribeSimulationApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
