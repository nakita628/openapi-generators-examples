import { os } from '@orpc/server'
import * as v from 'valibot'
import { CallbackListResponseSchema } from '../components'

export const getCallbacks = os
  .route({
    method: 'GET',
    path: '/callbacks',
    tags: ['Callback API'],
    summary: 'Get list of callback types with count for a requested Date.',
    description: 'Get list of callback types with count for a requested Date.',
  })
  .input(
    v.object({
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.codePoints(25),
        ),
      ),
      status: v.optional(v.picklist(['IN_PROGRESS', 'COMPLETE', 'FAILURE'])),
    }),
  )
  .output(CallbackListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
