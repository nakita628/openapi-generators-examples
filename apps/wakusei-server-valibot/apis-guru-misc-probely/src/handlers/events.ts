import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(EventSchema), v.description('Event objects')),
      }),
    ),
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
  .input(v.object({ id: IdSchema }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
