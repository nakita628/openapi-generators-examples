import { os } from '@orpc/server'
import { SendAnnouncementRequestSchema, SendAnnouncementResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSendAnnouncement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SendAnnouncement',
    description:
      'Triggers an asynchronous flow to send text, SSML, or audio announcements to rooms that are identified by a search or filter. ',
    successDescription: 'Success',
  })
  .input(SendAnnouncementRequestSchema)
  .output(SendAnnouncementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
