import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      company: v.optional(v.string()),
      site: v.optional(v.string()),
      deal: v.optional(v.string()),
      type: v.optional(v.picklist(['all', 'clicks', 'contacts'])),
      nexttoken: v.optional(v.string()),
      queryexecutionid: v.optional(v.string()),
    }),
  )
  .output(v.array(EventRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
