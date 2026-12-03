import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  HepScriptListResponseSchema,
  HepScriptResponseSchema,
  HepScriptUpsertSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScripts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'filter[profile]': Schema.optionalKey(Schema.String),
          'filter[type]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HepScriptListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScripts: t.procedure
    .input(Schema.toStandardSchemaV1(HepScriptUpsertSchema))
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsScriptId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })))
    .output(Schema.toStandardSchemaV1(HepScriptResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsScriptId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scriptId: Schema.String,
          guid: Schema.optionalKey(Schema.String),
          profile: Schema.optionalKey(Schema.String),
          hep_alias: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          hepid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(Schema.Boolean),
          script: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsScriptId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
