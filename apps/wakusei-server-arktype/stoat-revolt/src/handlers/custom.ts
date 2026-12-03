import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmojiParentSchema, EmojiSchema, IdSchema } from '../components'

export const getCustomEmojiEmojiId = os
  .route({
    method: 'GET',
    path: '/custom/emoji/{emoji_id}',
    tags: ['Emojis'],
    summary: 'Fetch Emoji',
    description: 'Fetch an emoji by its id.',
  })
  .input(type({ emoji_id: IdSchema }))
  .output(EmojiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomEmojiEmojiId = os
  .route({
    method: 'PUT',
    path: '/custom/emoji/{emoji_id}',
    tags: ['Emojis'],
    summary: 'Create New Emoji',
    description: 'Create an emoji by its Autumn upload id.',
  })
  .input(
    type({
      emoji_id: type('string'),
      name: type('string')
        .and(/^[a-z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('Server name'),
      parent: EmojiParentSchema.describe('Parent information'),
      'nsfw?': type('boolean').describe('Whether the emoji is mature'),
    }),
  )
  .output(EmojiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomEmojiEmojiId = os
  .route({
    method: 'DELETE',
    path: '/custom/emoji/{emoji_id}',
    tags: ['Emojis'],
    summary: 'Delete Emoji',
    description: 'Delete an emoji by its id.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ emoji_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCustomEmojiEmojiId = os
  .route({
    method: 'PATCH',
    path: '/custom/emoji/{emoji_id}',
    tags: ['Emojis'],
    summary: 'Edit Emoji',
    description: 'Edit an emoji by its id.',
  })
  .input(
    type({
      emoji_id: IdSchema,
      'name?': type(
        type('string')
          .and(/^[a-z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      )
        .or('null')
        .describe('Emoji name'),
    }),
  )
  .output(EmojiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
