import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsAppIdSchema, DefsBotIdSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../components'

export const getBotsInfo = os
  .route({
    method: 'GET',
    path: '/bots.info',
    tags: ['bots'],
    description: 'Gets information about a bot user.',
    successDescription: 'When successful, returns bot info by bot ID.',
  })
  .input(type({ token: type('string'), 'bot?': type('string') }))
  .output(
    type({
      bot: type({
        app_id: DefsAppIdSchema,
        deleted: 'boolean',
        icons: type({
          image_36: 'string.url',
          image_48: 'string.url',
          image_72: 'string.url',
          '+': 'reject',
        }),
        id: DefsBotIdSchema,
        name: 'string',
        updated: 'number.integer',
        'user_id?': DefsUserIdSchema,
        '+': 'reject',
      }),
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response from bots.info method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
