import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetAccessKeyLastUsed = os
  .route({
    method: 'GET',
    path: '/#Action=GetAccessKeyLastUsed',
    description:
      'Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AccessKeyId: v.pipe(v.string(), v.regex(/[\w]+/), v.minCodePoints(16), v.maxCodePoints(128)),
      Action: v.literal('GetAccessKeyLastUsed'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetAccessKeyLastUsed = os
  .route({
    method: 'POST',
    path: '/#Action=GetAccessKeyLastUsed',
    description:
      'Retrieves information about when the specified access key was last used. The information includes the date and time of last use, along with the Amazon Web Services service and Region that were specified in the last request made with that key.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetAccessKeyLastUsed'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
