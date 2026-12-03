import { os } from '@orpc/server'
import * as v from 'valibot'
import { OkSchema } from '../components'

export const postInboxUsername = os
  .route({
    method: 'POST',
    path: '/inbox/{username}',
    tags: ['Messaging'],
    summary: 'Send a private message',
    description: 'Send a private message to another player.\n',
    successDescription: 'The private message has been successfully sent.',
  })
  .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['someplayer'] })) }))
  .output(OkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
