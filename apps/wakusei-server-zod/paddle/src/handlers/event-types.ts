import { os } from '@orpc/server'
import * as z from 'zod'
import { EventTypeSchema, MetaSchema } from '../components'

export const getEventTypes = os
  .route({
    method: 'GET',
    path: '/event-types',
    tags: ['Event types'],
    summary: 'List events types',
    description: 'Returns a list of event types.\n\nThe response is not paginated.',
    successDescription: 'The request has succeeded.',
  })
  .output(z.object({ data: z.array(EventTypeSchema), meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
