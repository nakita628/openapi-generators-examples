import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAttributeAssignGroupJson = os
  .route({
    method: 'POST',
    path: '/attribute.assign.group.json',
    tags: ['attribute'],
    description: 'Assign attribute to the group',
    successDescription: 'successful operation',
  })
  .input(
    v.object({ id: v.string(), group_id: v.string(), attribute_set_id: v.optional(v.string()) }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ assigned: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
