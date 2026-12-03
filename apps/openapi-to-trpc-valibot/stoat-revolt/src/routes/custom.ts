import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmojiParentSchema, EmojiSchema, IdSchema } from '../components'

const t = initTRPC.create()

export const customRouter = t.router({
  getCustomEmojiEmojiId: t.procedure
    .input(v.object({ emoji_id: IdSchema }))
    .output(EmojiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomEmojiEmojiId: t.procedure
    .input(
      v.object({
        emoji_id: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('Server name'),
        ),
        parent: v.pipe(EmojiParentSchema, v.description('Parent information')),
        nsfw: v.pipe(v.optional(v.boolean(), false), v.description('Whether the emoji is mature')),
      }),
    )
    .output(EmojiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomEmojiEmojiId: t.procedure.input(v.object({ emoji_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCustomEmojiEmojiId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
