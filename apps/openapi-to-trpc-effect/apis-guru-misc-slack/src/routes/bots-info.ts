import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsAppIdSchema, DefsBotIdSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const botsInfoRouter = t.router({
  getBotsInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String, bot: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            bot: Schema.StructWithRest(
              Schema.Struct({
                app_id: DefsAppIdSchema,
                deleted: Schema.Boolean,
                icons: Schema.StructWithRest(
                  Schema.Struct({
                    image_36: Schema.String.check(
                      Schema.makeFilter((input) => URL.canParse(input)),
                    ),
                    image_48: Schema.String.check(
                      Schema.makeFilter((input) => URL.canParse(input)),
                    ),
                    image_72: Schema.String.check(
                      Schema.makeFilter((input) => URL.canParse(input)),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['image_36', 'image_48', 'image_72'].includes(key),
                    ),
                  ),
                ),
                id: DefsBotIdSchema,
                name: Schema.String,
                updated: Schema.Number.check(Schema.isInt()),
                user_id: Schema.optionalKey(DefsUserIdSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['app_id', 'deleted', 'icons', 'id', 'name', 'updated', 'user_id'].includes(key),
                ),
              ),
            ),
            ok: DefsOkTrueSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['bot', 'ok'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response from bots.info method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
