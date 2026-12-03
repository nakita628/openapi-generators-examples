import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsResponseMetadataSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersListRouter = t.router({
  getUsersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          include_locale: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            cache_ts: Schema.Number.check(Schema.isInt()),
            members: Schema.Array(ObjsUserSchema).check(Schema.isMinLength(1), Schema.isUnique()),
            ok: DefsOkTrueSchema,
            response_metadata: Schema.optionalKey(ObjsResponseMetadataSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['cache_ts', 'members', 'ok', 'response_metadata'].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Schema for successful response from users.list method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
