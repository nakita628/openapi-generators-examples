import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsResourcesListRouter = t.router({
  getAppsPermissionsResourcesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: DefsOkTrueSchema,
          resources: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              type: Schema.optionalKey(Schema.String),
            }),
          ),
          response_metadata: Schema.optionalKey(
            Schema.StructWithRest(Schema.Struct({ next_cursor: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['next_cursor'].includes(key)),
              ),
            ),
          ),
        }).annotate({
          description: 'Schema for successful response apps.permissions.resources.list method',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
