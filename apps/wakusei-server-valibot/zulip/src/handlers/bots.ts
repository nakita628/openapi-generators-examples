import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      bot_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            api_key: v.pipe(v.string(), v.description('The API key for the bot.\n')),
          }),
        ),
        v.metadata({
          examples: [{ msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' }],
        }),
      ),
    ]),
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
    v.object({
      bot_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            api_key: v.pipe(v.string(), v.description('The new API key for the bot.\n')),
          }),
        ),
        v.metadata({
          examples: [{ msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' }],
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
