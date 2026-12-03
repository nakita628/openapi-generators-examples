import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const exportRouter = t.router({
  getExportCsvRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      z.object({
        registrierkasseUuid: z.string(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
        posten: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportDep131RegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      z.object({
        registrierkasseUuid: z.string(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportDep7RegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      z.object({
        registrierkasseUuid: z.string(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportGobdRegistrierkassenRegistrierkasseUuid: t.procedure
    .input(
      z.object({
        registrierkasseUuid: z.string(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportHtmlBelegeBelegUuid: t.procedure.input(z.object({ belegUuid: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportPdfBelegeBelegUuid: t.procedure.input(z.object({ belegUuid: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportQrBelegeBelegUuid: t.procedure.input(z.object({ belegUuid: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportThermalPrintBelegeBelegUuid: t.procedure
    .input(
      z.object({
        belegUuid: z.string(),
        qr: z.boolean().default(true).exactOptional(),
        width: z.int().default(42).exactOptional(),
        dialect: z.enum(['escpos', 'escposlite', 'star', 'text']).default('escpos').exactOptional(),
        encoding: z.enum(['raw', 'base64']).default('raw').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportXlsRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      z.object({
        registrierkasseUuid: z.string(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
