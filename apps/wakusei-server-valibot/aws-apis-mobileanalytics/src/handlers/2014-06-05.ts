import { os } from '@orpc/server'
import * as v from 'valibot'
import { EventSchema } from '../components'

export const post20140605EventsXAmzClientContext = os
  .route({
    method: 'POST',
    path: '/2014-06-05/events#x-amz-Client-Context',
    description:
      'The PutEvents operation records one or more events. You can have up to 1,500 unique custom events per app, any combination of up to 40 attributes and metrics per custom event, and any number of attribute or metric values.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      events: v.pipe(v.array(EventSchema), v.description('An array of Event JSON objects')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
