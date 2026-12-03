import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const exportRouter = t.router({
  getExportCsvRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      v.object({
        registrierkasseUuid: v.string(),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
        posten: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportDep131RegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      v.object({
        registrierkasseUuid: v.string(),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportDep7RegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      v.object({
        registrierkasseUuid: v.string(),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportGobdRegistrierkassenRegistrierkasseUuid: t.procedure
    .input(
      v.object({
        registrierkasseUuid: v.string(),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportHtmlBelegeBelegUuid: t.procedure.input(v.object({ belegUuid: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportPdfBelegeBelegUuid: t.procedure.input(v.object({ belegUuid: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportQrBelegeBelegUuid: t.procedure.input(v.object({ belegUuid: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportThermalPrintBelegeBelegUuid: t.procedure
    .input(
      v.object({
        belegUuid: v.string(),
        qr: v.optional(v.boolean(), true),
        width: v.optional(v.pipe(v.number(), v.integer()), 42),
        dialect: v.optional(v.picklist(['escpos', 'escposlite', 'star', 'text']), 'escpos'),
        encoding: v.optional(v.picklist(['raw', 'base64']), 'raw'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportXlsRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      v.object({
        registrierkasseUuid: v.string(),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
