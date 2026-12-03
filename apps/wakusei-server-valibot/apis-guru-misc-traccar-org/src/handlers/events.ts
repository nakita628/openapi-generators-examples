import { os } from '@orpc/server'
import * as v from 'valibot'
import { EventSchema } from '../components'

export const getEventsId = os
  .route({ method: 'GET', path: '/events/{id}', tags: ['Events'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
