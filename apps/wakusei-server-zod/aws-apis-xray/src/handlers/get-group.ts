import { os } from '@orpc/server'
import * as z from 'zod'
import { GetGroupResultSchema } from '../components'

export const postGetGroup = os
  .route({
    method: 'POST',
    path: '/GetGroup',
    description: 'Retrieves group resource details.',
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
  .output(GetGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
