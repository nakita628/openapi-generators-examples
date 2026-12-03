import { os } from '@orpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

export const getBotStorage = os
  .route({
    method: 'GET',
    path: '/bot_storage',
    tags: ['bots'],
    summary: "Get a bot's stored data",
    description:
      '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nRetrieve [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      keys: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['foo']] }),
        ),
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
            storage: v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.string(),
                  v.description('`{key}`: The stored string value for this key.\n'),
                ),
              ),
              v.description(
                'A dictionary with string key-value pairs of\ndata stored for the bot user.\n\nIf the `keys` parameter was passed, then only\nthe key-value pairs matching the list of keys\nwill be returned.\n',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ result: 'success', msg: '', storage: { foo: 'bar' } }] }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotStorage = os
  .route({
    method: 'PUT',
    path: '/bot_storage',
    tags: ['bots'],
    summary: "Update a bot's stored data",
    description:
      '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nAdd or update [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\nEach bot has a limited storage set by the server, which normally is a\ndefault of 10,000,000 characters.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotStorage = os
  .route({
    method: 'DELETE',
    path: '/bot_storage',
    tags: ['bots'],
    summary: "Remove a bot's stored data",
    description:
      '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nDelete [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
