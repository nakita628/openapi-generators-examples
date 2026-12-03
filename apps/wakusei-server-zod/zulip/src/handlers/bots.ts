import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      bot_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          api_key: z.string().meta({ description: 'The API key for the bot.\n' }).exactOptional(),
        })
        .meta({
          examples: [{ msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' }],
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
    z.object({
      bot_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          api_key: z
            .string()
            .meta({ description: 'The new API key for the bot.\n' })
            .exactOptional(),
        })
        .meta({
          examples: [{ msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' }],
        }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
