import { os } from '@orpc/server'
import * as z from 'zod'

export const postAttributeUnassignSetJson = os
  .route({
    method: 'POST',
    path: '/attribute.unassign.set.json',
    tags: ['attribute'],
    description: 'Unassign attribute from attribute set',
    successDescription: 'successful operation',
  })
  .input(z.object({ id: z.string(), attribute_set_id: z.string() }))
  .output(
    z.object({
      result: z.object({ unassigned: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
