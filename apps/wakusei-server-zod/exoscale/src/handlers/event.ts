import { os } from '@orpc/server'
import * as z from 'zod'
import { EventSchema } from '../components'

export const getEvent = os
  .route({
    method: 'GET',
    path: '/event',
    tags: ['event'],
    summary: 'List Events',
    description:
      'Retrieve Mutation Events for a given date range. Defaults to retrieving Events for the past 24 hours.\n         Both a `from` and `to` arguments can be specified to filter Events over a specific period.\n         Events will be the the most descriptive possible but not all fields are mandatory',
    successDescription: '200',
  })
  .input(
    z.object({
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
