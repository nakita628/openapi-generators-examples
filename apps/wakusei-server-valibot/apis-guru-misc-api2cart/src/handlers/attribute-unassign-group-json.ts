import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAttributeUnassignGroupJson = os
  .route({
    method: 'POST',
    path: '/attribute.unassign.group.json',
    tags: ['attribute'],
    description: 'Unassign attribute from group',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string(), group_id: v.string() }))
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
