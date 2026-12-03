import { os } from '@orpc/server'
import * as z from 'zod'
import { EmojiParentSchema, EmojiSchema, IdSchema } from '../components'

export const getCustomEmojiEmojiId = os
  .route({
    method: 'GET',
    path: '/custom/emoji/{emoji_id}',
    tags: ['Emojis'],
    summary: 'Fetch Emoji',
    description: 'Fetch an emoji by its id.',
  })
  .input(z.object({ emoji_id: IdSchema }))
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
    z.object({
      emoji_id: z.string(),
      name: z
        .string()
        .regex(/^[a-z0-9_]+$/)
        .min(1)
        .max(32)
        .meta({ description: 'Server name' }),
      parent: EmojiParentSchema.meta({ description: 'Parent information' }),
      nsfw: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether the emoji is mature' })
        .exactOptional(),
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
  .input(z.object({ emoji_id: IdSchema }))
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
    z.object({
      emoji_id: IdSchema,
      name: z
        .string()
        .regex(/^[a-z0-9_]+$/)
        .min(1)
        .max(32)
        .nullable()
        .meta({ description: 'Emoji name' })
        .exactOptional(),
    }),
  )
  .output(EmojiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
