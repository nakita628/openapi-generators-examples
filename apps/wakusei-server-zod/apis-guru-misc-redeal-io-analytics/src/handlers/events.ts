import { os } from '@orpc/server'
import * as z from 'zod'
import { EventRecordSchema } from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['developers'],
    summary: 'get events for analytics',
    description:
      'By passing in the company, site or deal Id a set of user interaction event records is returned. For pagination of a large result set use queryexecutionid and nexttoken instead.\n',
    successDescription: 'analytics results matching criteria',
  })
  .input(
    z.object({
      company: z.string().exactOptional(),
      site: z.string().exactOptional(),
      deal: z.string().exactOptional(),
      type: z.enum(['all', 'clicks', 'contacts']).exactOptional(),
      nexttoken: z.string().exactOptional(),
      queryexecutionid: z.string().exactOptional(),
    }),
  )
  .output(z.array(EventRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
