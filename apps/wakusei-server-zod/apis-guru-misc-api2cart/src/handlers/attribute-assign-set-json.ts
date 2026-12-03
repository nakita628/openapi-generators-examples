import { os } from '@orpc/server'
import * as z from 'zod'

export const postAttributeAssignSetJson = os
  .route({
    method: 'POST',
    path: '/attribute.assign.set.json',
    tags: ['attribute'],
    description: 'Assign attribute to the attribute set',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      group_id: z.string().exactOptional(),
      attribute_set_id: z.string(),
    }),
  )
  .output(
    z.object({
      result: z.object({ assigned: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
