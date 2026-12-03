import { os } from '@orpc/server'
import { SessionServerCreateSchema, SessionServerSchema } from '../components'

export const postSessionServer = os
  .route({
    method: 'POST',
    path: '/session-server',
    tags: ['session-server'],
    description:
      'Create a new session for a DeviceServer. Provide the Installation token in the "X-Bunq-Client-Authentication" header. And don\'t forget to create the "X-Bunq-Client-Signature" header. The response contains a Session token that should be used for as the "X-Bunq-Client-Authentication" header for all future API calls. The ip address making this call needs to match the ip address bound to your API key.',
    successDescription:
      'Once you have created an Installation and a DeviceServer with that Installation, then you are ready to start a session! A session expires after the same amount of time you have set for Auto Logout in your user account. By default this is 1 week. If a request is made 30 seconds before a session expires, it will be extended from that moment by your auto logout time, but never by more than 5 minutes.',
  })
  .input(SessionServerSchema)
  .output(SessionServerCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
