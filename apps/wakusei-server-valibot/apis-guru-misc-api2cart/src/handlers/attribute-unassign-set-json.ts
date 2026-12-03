import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAttributeUnassignSetJson = os
  .route({
    method: 'POST',
    path: '/attribute.unassign.set.json',
    tags: ['attribute'],
    description: 'Unassign attribute from attribute set',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string(), attribute_set_id: v.string() }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ unassigned: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
