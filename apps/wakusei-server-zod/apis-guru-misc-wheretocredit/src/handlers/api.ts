import { os } from '@orpc/server'
import * as z from 'zod'
import { CalculateResultSchema, ItinerarySchema, ProgramSchema } from '../components'

export const postApi10Calculate = os
  .route({
    method: 'POST',
    path: '/api/1.0/calculate',
    tags: ['Calculate'],
    summary: 'Calculates the number of miles earned for every frequent flyer program.',
    successDescription:
      'Success.  However individual <code>CalculateResults</code> in the response could have failed.',
  })
  .input(
    z
      .array(ItinerarySchema)
      .nullable()
      .meta({
        description:
          'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
      }),
  )
  .output(z.array(CalculateResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi10Programs = os
  .route({
    method: 'GET',
    path: '/api/1.0/programs',
    tags: ['Programs'],
    summary: 'Lists all supported frequent flyer programs.',
    successDescription: 'Success',
  })
  .output(z.array(ProgramSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
