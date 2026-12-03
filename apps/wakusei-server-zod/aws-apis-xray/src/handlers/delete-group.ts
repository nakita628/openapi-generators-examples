import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteGroupResultSchema } from '../components'

export const postDeleteGroup = os
  .route({
    method: 'POST',
    path: '/DeleteGroup',
    description: 'Deletes a group resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GroupName: z
        .string()
        .min(1)
        .max(32)
        .meta({ description: 'The case-sensitive name of the group.' })
        .exactOptional(),
      GroupARN: z
        .string()
        .min(1)
        .max(400)
        .meta({ description: 'The ARN of the group that was generated on creation.' })
        .exactOptional(),
    }),
  )
  .output(DeleteGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
