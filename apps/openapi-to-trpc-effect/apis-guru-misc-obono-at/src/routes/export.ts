import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const exportRouter = t.router({
  getExportCsvRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrierkasseUuid: Schema.String,
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          posten: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportDep131RegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrierkasseUuid: Schema.String,
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportDep7RegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrierkasseUuid: Schema.String,
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportGobdRegistrierkassenRegistrierkasseUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrierkasseUuid: Schema.String,
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportHtmlBelegeBelegUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportPdfBelegeBelegUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportQrBelegeBelegUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportThermalPrintBelegeBelegUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          belegUuid: Schema.String,
          qr: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          width: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(42)),
          ),
          dialect: Schema.Literals(['escpos', 'escposlite', 'star', 'text']).pipe(
            Schema.withDecodingDefault(Effect.succeed('escpos')),
          ),
          encoding: Schema.Literals(['raw', 'base64']).pipe(
            Schema.withDecodingDefault(Effect.succeed('raw')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportXlsRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrierkasseUuid: Schema.String,
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
