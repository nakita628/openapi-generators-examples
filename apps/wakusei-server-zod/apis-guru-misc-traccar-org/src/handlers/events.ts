import { os } from '@orpc/server'
import * as z from 'zod'
import { EventSchema } from '../components'

export const getEventsId = os
  .route({ method: 'GET', path: '/events/{id}', tags: ['Events'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
