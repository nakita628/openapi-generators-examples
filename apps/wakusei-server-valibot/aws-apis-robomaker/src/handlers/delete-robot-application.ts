import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteRobotApplicationResponseSchema } from '../components'

export const postDeleteRobotApplication = os
  .route({
    method: 'POST',
    path: '/deleteRobotApplication',
    description: 'Deletes a robot application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the the robot application.'),
      ),
      applicationVersion: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/(\$LATEST)|[0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The version of the robot application to delete.'),
        ),
      ),
    }),
  )
  .output(DeleteRobotApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
