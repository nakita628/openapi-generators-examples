import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmojiParentSchema, EmojiSchema, IdSchema } from '../components'

const t = initTRPC.create()

export const customRouter = t.router({
  getCustomEmojiEmojiId: t.procedure
    .input(z.object({ emoji_id: IdSchema }))
    .output(EmojiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomEmojiEmojiId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomEmojiEmojiId: t.procedure.input(z.object({ emoji_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCustomEmojiEmojiId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
