import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BotWithUserResponseSchema,
  DataCreateBotSchema,
  DiscoverRequestSchema,
  FetchBotResponseSchema,
  FieldsBotSchema,
  IdSchema,
  OwnedBotsResponseSchema,
  PublicBotSchema,
} from '../components'

export const postBotsCreate = os
  .route({
    method: 'POST',
    path: '/bots/create',
    tags: ['Bots'],
    summary: 'Create Bot',
    description: 'Create a new Revolt bot.',
  })
  .input(DataCreateBotSchema)
  .output(BotWithUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsTargetInvite = os
  .route({
    method: 'GET',
    path: '/bots/{target}/invite',
    tags: ['Bots'],
    summary: 'Fetch Public Bot',
    description: 'Fetch details of a public (or owned) bot by its id.',
  })
  .input(type({ target: IdSchema }))
  .output(PublicBotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBotsTargetInvite = os
  .route({
    method: 'POST',
    path: '/bots/{target}/invite',
    tags: ['Bots'],
    summary: 'Invite Bot',
    description: 'Invite a bot to a server or group by its id.`',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      target: IdSchema,
      'permissions?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotId = os
  .route({
    method: 'GET',
    path: '/bots/{bot_id}',
    tags: ['Bots'],
    summary: 'Fetch Bot',
    description: 'Fetch details of a bot you own by its id.',
  })
  .input(type({ bot_id: IdSchema }))
  .output(FetchBotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotId = os
  .route({
    method: 'DELETE',
    path: '/bots/{bot_id}',
    tags: ['Bots'],
    summary: 'Delete Bot',
    description: 'Delete a bot by its id.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ bot_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBotsBotId = os
  .route({
    method: 'PATCH',
    path: '/bots/{bot_id}',
    tags: ['Bots'],
    summary: 'Edit Bot',
    description: 'Edit bot details by its id.',
  })
  .input(
    type({
      bot_id: IdSchema,
      'name?': type(
        type('string')
          .and(/^(\p{L}|[\d_.-])+$/u)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      )
        .or('null')
        .describe('Bot username'),
      'public?': type('boolean | null').describe('Whether the bot can be added by anyone'),
      'default_permissions?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe('The permissions the bot will ask to have upon being invited to a server,'),
      'analytics?': type('boolean | null').describe(
        'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
      ),
      'interactions_url?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      )
        .or('null')
        .describe('Interactions URL'),
      'remove?': type(FieldsBotSchema).array().describe('Fields to remove from bot object'),
    }),
  )
  .output(BotWithUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsMe = os
  .route({
    method: 'GET',
    path: '/bots/@me',
    tags: ['Bots'],
    summary: 'Fetch Owned Bots',
    description: 'Fetch all of the bots that you have control over.',
  })
  .output(OwnedBotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBotsBotIdDiscover = os
  .route({
    method: 'GET',
    path: '/bots/{bot_id}/discover',
    tags: ['Discover'],
    summary: 'Get Discover request status',
    description:
      'Fetches the status of your Discover request. If it has been approved or denied, the reason will be provided (if applicable). This endpoint is ONLY USEFUL in production on stoat.chat/app .',
  })
  .input(type({ bot_id: IdSchema }))
  .output(DiscoverRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBotsBotIdDiscover = os
  .route({
    method: 'PUT',
    path: '/bots/{bot_id}/discover',
    tags: ['Discover'],
    summary: 'Add bot to Discover',
    description:
      'This puts your bot into the Discover request queue. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ bot_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBotsBotIdDiscover = os
  .route({
    method: 'DELETE',
    path: '/bots/{bot_id}/discover',
    tags: ['Discover'],
    summary: 'Delete Discover request',
    description:
      'This cannot be used if your request is no longer in the queue (ie approved or rejected). If you wish to reapply after a rejection, submit another POST. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ bot_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
