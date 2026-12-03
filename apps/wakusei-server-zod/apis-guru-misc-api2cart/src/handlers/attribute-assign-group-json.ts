import { os } from '@orpc/server'
import * as z from 'zod'

export const postAttributeAssignGroupJson = os
  .route({
    method: 'POST',
    path: '/attribute.assign.group.json',
    tags: ['attribute'],
    description: 'Assign attribute to the group',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      group_id: z.string(),
      attribute_set_id: z.string().exactOptional(),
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
