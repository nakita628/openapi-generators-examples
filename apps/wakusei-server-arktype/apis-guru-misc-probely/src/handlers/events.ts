import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(EventSchema).array().describe('Event objects'),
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
  .input(type({ id: IdSchema }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
