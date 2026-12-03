import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { EmojiParentSchema, EmojiSchema, IdSchema } from '../components'

const t = initTRPC.create()

export const customRouter = t.router({
  getCustomEmojiEmojiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: IdSchema })))
    .output(Schema.toStandardSchemaV1(EmojiSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomEmojiEmojiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emoji_id: Schema.String,
          name: Schema.String.check(
            Schema.isPattern(/^[a-z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ description: 'Server name' }),
          parent: EmojiParentSchema.annotate({ description: 'Parent information' }),
          nsfw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether the emoji is mature',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmojiSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomEmojiEmojiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ emoji_id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomEmojiEmojiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emoji_id: IdSchema,
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-z0-9_]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 32, {
                  expected: 'a string of at most 32 characters',
                }),
              ),
            ).annotate({ description: 'Emoji name' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmojiSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
