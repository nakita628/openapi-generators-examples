import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteSimulationApplicationResponseSchema } from '../components'

export const postDeleteSimulationApplication = os
  .route({
    method: 'POST',
    path: '/deleteSimulationApplication',
    description: 'Deletes a simulation application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The application information for the simulation application to delete.'),
      ),
      applicationVersion: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/(\$LATEST)|[0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The version of the simulation application to delete.'),
        ),
      ),
    }),
  )
  .output(DeleteSimulationApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
