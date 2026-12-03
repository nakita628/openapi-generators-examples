import { os } from '@orpc/server'
import * as v from 'valibot'
import { EmojiParentSchema, EmojiSchema, IdSchema } from '../components'

export const getCustomEmojiEmojiId = os
  .route({
    method: 'GET',
    path: '/custom/emoji/{emoji_id}',
    tags: ['Emojis'],
    summary: 'Fetch Emoji',
    description: 'Fetch an emoji by its id.',
  })
  .input(v.object({ emoji_id: IdSchema }))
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
    v.object({
      emoji_id: v.string(),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Server name'),
      ),
      parent: v.pipe(EmojiParentSchema, v.description('Parent information')),
      nsfw: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Whether the emoji is mature')),
      ),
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
  .input(v.object({ emoji_id: IdSchema }))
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
    v.object({
      emoji_id: IdSchema,
      name: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
          ),
          v.description('Emoji name'),
        ),
      ),
    }),
  )
  .output(EmojiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
