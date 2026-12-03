import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsTeamSchema, DefsUserIdSchema } from '../components'

export const getRtmConnect = os
  .route({
    method: 'GET',
    path: '/rtm.connect',
    tags: ['rtm'],
    description: 'Starts a Real Time Messaging session.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      token: type('string'),
      'batch_presence_aware?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'presence_sub?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      ok: DefsOkTrueSchema,
      self: type({ id: DefsUserIdSchema, name: 'string', '+': 'reject' }),
      team: type({ domain: 'string', id: DefsTeamSchema, name: 'string', '+': 'reject' }),
      url: 'string.url',
      '+': 'reject',
    }).describe('Schema for successful response from rtm.connect method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
