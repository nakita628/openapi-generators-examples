import { os } from '@orpc/server'
import * as z from 'zod'

export const postAttributeUnassignGroupJson = os
  .route({
    method: 'POST',
    path: '/attribute.unassign.group.json',
    tags: ['attribute'],
    description: 'Unassign attribute from group',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.string(), group_id: z.string() }))
  .output(
    z.object({
      result: z.object({ unassigned: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
