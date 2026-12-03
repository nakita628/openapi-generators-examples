import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetGroupResultSchema } from '../components'

export const postGetGroup = os
  .route({
    method: 'POST',
    path: '/GetGroup',
    description: 'Retrieves group resource details.',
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
  .output(GetGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
