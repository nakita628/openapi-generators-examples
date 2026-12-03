import { oc } from '@orpc/contract'
import * as z from 'zod'
import { AnnunciatorMessageTypeSchema, MessageViewModelSchema } from './components'

export const contract = {
  getApiMessageMessageAnnunciatorCurrent: oc
    .route({
      method: 'GET',
      path: '/api/Message/message/{annunciator}/current',
      tags: ['Message'],
      summary: 'Return the current message by annunciator type',
      successDescription: 'Success',
    })
    .input(z.object({ annunciator: AnnunciatorMessageTypeSchema }))
    .output(MessageViewModelSchema),
  getApiMessageMessageAnnunciatorDate: oc
    .route({
      method: 'GET',
      path: '/api/Message/message/{annunciator}/{date}',
      tags: ['Message'],
      summary: 'Return the most recent message by annunciator after date time specified',
      successDescription: 'Latest message for given annunciator was issued before specified date',
    })
    .input(
      z.object({
        annunciator: AnnunciatorMessageTypeSchema,
        date: z.iso.datetime({ offset: true }),
      }),
    )
    .output(MessageViewModelSchema),
}
