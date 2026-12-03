import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, DefsTeamSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const rtmConnectRouter = t.router({
  getRtmConnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          batch_presence_aware: Schema.optionalKey(Schema.Boolean),
          presence_sub: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            ok: DefsOkTrueSchema,
            self: Schema.StructWithRest(
              Schema.Struct({ id: DefsUserIdSchema, name: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'name'].includes(key)),
              ),
            ),
            team: Schema.StructWithRest(
              Schema.Struct({ domain: Schema.String, id: DefsTeamSchema, name: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['domain', 'id', 'name'].includes(key)),
              ),
            ),
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['ok', 'self', 'team', 'url'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response from rtm.connect method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
