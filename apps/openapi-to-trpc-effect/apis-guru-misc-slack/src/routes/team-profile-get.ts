import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsTeamProfileFieldSchema } from '../components'

const t = initTRPC.create()

export const teamProfileGetRouter = t.router({
  getTeamProfileGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String, visibility: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            ok: DefsOkTrueSchema,
            profile: Schema.StructWithRest(
              Schema.Struct({
                fields: Schema.Array(ObjsTeamProfileFieldSchema).check(Schema.isUnique()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['fields'].includes(key)),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['ok', 'profile'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response from team.profile.get method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
