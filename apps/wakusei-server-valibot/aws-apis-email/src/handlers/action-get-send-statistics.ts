import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetSendStatistics = os
  .route({
    method: 'GET',
    path: '/#Action=GetSendStatistics',
    description:
      '<p>Provides sending statistics for the current AWS Region. The result is a list of data points, representing the last two weeks of sending activity. Each data point in the list contains statistics for a 15-minute period of time.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetSendStatistics'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetSendStatistics = os
  .route({
    method: 'POST',
    path: '/#Action=GetSendStatistics',
    description:
      '<p>Provides sending statistics for the current AWS Region. The result is a list of data points, representing the last two weeks of sending activity. Each data point in the list contains statistics for a 15-minute period of time.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetSendStatistics'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
