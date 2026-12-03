import { os } from '@orpc/server'
import { type } from 'arktype'
import { JsonSuccessBaseSchema } from '../components'

export const getBotsBotIdApiKey = os
  .route({
    method: 'GET',
    path: '/bots/{bot_id}/api_key',
    tags: ['users'],
    summary: "Get a bot's API key",
    description:
      "Fetch the API key for a bot user. Only the bot's owner and\norganization administrators have access to a bot's API key.\n\n**Changes**: New in Zulip 12.0 (feature level 463).\n",
    successDescription: 'Success.',
  })
  .input(
    type({
      bot_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'api_key?': type('string').describe('The API key for the bot.\n'),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsBotIdApiKeyRegenerate = os
  .route({
    method: 'POST',
    path: '/bots/{bot_id}/api_key/regenerate',
    tags: ['users'],
    summary: "Regenerate a bot's API key",
    description:
      "Generate a new API key for a bot user. Only the bot's owner and\norganization administrators have access to a bot's API key.\n",
    successDescription: 'Success.',
  })
  .input(
    type({
      bot_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'api_key?': type('string').describe('The new API key for the bot.\n'),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
