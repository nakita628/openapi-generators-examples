import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EventSchema,
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events/',
    tags: ['Events'],
    summary: 'List account events',
    successDescription: 'Event list',
  })
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(EventSchema).meta({ description: 'Event objects' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsId = os
  .route({
    method: 'GET',
    path: '/events/{id}/',
    tags: ['Events'],
    summary: 'Retrieve account event',
    successDescription: 'A Probely event',
  })
  .input(z.object({ id: IdSchema }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
