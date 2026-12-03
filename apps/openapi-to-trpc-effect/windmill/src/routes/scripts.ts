import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HubScriptKindSchema } from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsHubGetPath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsHubGetFullPath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.String,
          lockfile: Schema.optionalKey(Schema.String),
          schema: Schema.optionalKey(Schema.Unknown),
          language: Schema.String,
          summary: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsHubPickPath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsHubTop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number),
          app: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.Number,
                ask_id: Schema.Number,
                summary: Schema.String,
                description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                app: Schema.String,
                version_id: Schema.Number,
                kind: HubScriptKindSchema,
                votes: Schema.Number,
                views: Schema.Number,
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
