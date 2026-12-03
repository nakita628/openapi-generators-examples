import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BotWithUserResponseSchema,
  DataCreateBotSchema,
  DiscoverRequestSchema,
  FetchBotResponseSchema,
  FieldsBotSchema,
  IdSchema,
  InviteBotDestinationSchema,
  OwnedBotsResponseSchema,
  PublicBotSchema,
} from '../components'

const t = initTRPC.create()

export const botsRouter = t.router({
  postBotsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(DataCreateBotSchema))
    .output(Schema.toStandardSchemaV1(BotWithUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsTargetInvite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(PublicBotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsTargetInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          body: InviteBotDestinationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema })))
    .output(Schema.toStandardSchemaV1(FetchBotResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBotsBotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bot_id: IdSchema,
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(\p{L}|[\d_.-])+$/u),
                Schema.makeFilter((input) => [...input].length >= 2, {
                  expected: 'a string of at least 2 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 32, {
                  expected: 'a string of at most 32 characters',
                }),
              ),
            ).annotate({ description: 'Bot username' }),
          ),
          public: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the bot can be added by anyone',
            }),
          ),
          default_permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description:
                'The permissions the bot will ask to have upon being invited to a server,',
            }),
          ),
          analytics: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
            }),
          ),
          interactions_url: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 2048, {
                  expected: 'a string of at most 2048 characters',
                }),
              ),
            ).annotate({ description: 'Interactions URL' }),
          ),
          remove: Schema.Array(FieldsBotSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Fields to remove from bot object' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BotWithUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsMe: t.procedure.output(Schema.toStandardSchemaV1(OwnedBotsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBotsBotIdDiscover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema })))
    .output(Schema.toStandardSchemaV1(DiscoverRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdDiscover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotIdDiscover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bot_id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
