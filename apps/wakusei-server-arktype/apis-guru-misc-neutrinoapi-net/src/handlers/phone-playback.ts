import { os } from '@orpc/server'
import { PhonePlaybackResponseSchema } from '../components'

export const postPhonePlayback = os
  .route({
    method: 'POST',
    path: '/phone-playback',
    tags: ['Telephony'],
    summary: 'Phone Playback',
    description: 'Make an automated call to any valid phone number and playback an audio message',
  })
  .output(PhonePlaybackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
