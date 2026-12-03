import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const appsRouter = t.router({
  getAppsHubList: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apps: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.Number,
                app_id: Schema.Number,
                summary: Schema.String,
                apps: Schema.Array(Schema.String),
                approved: Schema.Boolean,
                votes: Schema.Number,
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsHubGetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app: Schema.Struct({ summary: Schema.String, value: Schema.Unknown }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsHubGetRawId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ app: Schema.Struct({ summary: Schema.String, value: Schema.Unknown }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
