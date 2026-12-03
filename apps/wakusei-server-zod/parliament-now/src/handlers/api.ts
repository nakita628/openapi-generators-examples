import { os } from '@orpc/server'
import * as z from 'zod'
import { AnnunciatorMessageTypeSchema, MessageViewModelSchema } from '../components'

export const getApiMessageMessageAnnunciatorCurrent = os
  .route({
    method: 'GET',
    path: '/api/Message/message/{annunciator}/current',
    tags: ['Message'],
    summary: 'Return the current message by annunciator type',
    successDescription: 'Success',
  })
  .input(z.object({ annunciator: AnnunciatorMessageTypeSchema }))
  .output(MessageViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMessageMessageAnnunciatorDate = os
  .route({
    method: 'GET',
    path: '/api/Message/message/{annunciator}/{date}',
    tags: ['Message'],
    summary: 'Return the most recent message by annunciator after date time specified',
    successDescription: 'Latest message for given annunciator was issued before specified date',
  })
  .input(
    z.object({ annunciator: AnnunciatorMessageTypeSchema, date: z.iso.datetime({ offset: true }) }),
  )
  .output(MessageViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
