import { os } from '@orpc/server'
import * as v from 'valibot'
import { OffsetSchema, SalesLineSchema } from '../components'

export const getAnything = os
  .route({ method: 'GET', path: '/anything' })
  .output(
    v.partial(
      v.object({
        dateTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        offsetAfter: OffsetSchema,
        offsetBefore: OffsetSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnything = os
  .route({ method: 'POST', path: '/anything' })
  .input(v.partial(v.object({ circular: OffsetSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnything = os
  .route({
    method: 'PUT',
    path: '/anything',
    description:
      'This operation is different because it has a circular ref array as a parameter and in its response, but not its request body.',
  })
  .output(v.array(SalesLineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
