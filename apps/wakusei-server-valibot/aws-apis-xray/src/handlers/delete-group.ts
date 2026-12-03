import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteGroupResultSchema } from '../components'

export const postDeleteGroup = os
  .route({
    method: 'POST',
    path: '/DeleteGroup',
    description: 'Deletes a group resource.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        GroupName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('The case-sensitive name of the group.'),
        ),
        GroupARN: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
          v.description('The ARN of the group that was generated on creation.'),
        ),
      }),
    ),
  )
  .output(DeleteGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
