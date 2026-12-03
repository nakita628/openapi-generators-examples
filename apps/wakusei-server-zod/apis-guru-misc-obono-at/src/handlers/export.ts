import { os } from '@orpc/server'
import * as z from 'zod'

export const getExportCsvRegistrierkassenRegistrierkasseUuidBelege = os
  .route({
    method: 'GET',
    path: '/export/csv/registrierkassen/{registrierkasseUuid}/belege',
    tags: ['export'],
    successDescription:
      'The exported data of a particular `Registrierkasse` in its CSV representation.',
  })
  .input(
    z.object({
      registrierkasseUuid: z.string(),
      before: z.string().exactOptional(),
      after: z.string().exactOptional(),
      posten: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportDep131RegistrierkassenRegistrierkasseUuidBelege = os
  .route({
    method: 'GET',
    path: '/export/dep131/registrierkassen/{registrierkasseUuid}/belege',
    tags: ['export'],
    successDescription:
      'The exported data of a particular `Registrierkasse` in its DEP131 / CSV representation.',
  })
  .input(
    z.object({
      registrierkasseUuid: z.string(),
      before: z.string().exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportDep7RegistrierkassenRegistrierkasseUuidBelege = os
  .route({
    method: 'GET',
    path: '/export/dep7/registrierkassen/{registrierkasseUuid}/belege',
    tags: ['export'],
    successDescription:
      'The exported data of a particular `Registrierkasse` in its DEP7 representation.',
  })
  .input(
    z.object({
      registrierkasseUuid: z.string(),
      before: z.string().exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportGobdRegistrierkassenRegistrierkasseUuid = os
  .route({
    method: 'GET',
    path: '/export/gobd/registrierkassen/{registrierkasseUuid}',
    tags: ['export'],
    successDescription:
      'The exported data of a particular `Registrierkasse` in its GoBD representation.',
  })
  .input(
    z.object({
      registrierkasseUuid: z.string(),
      before: z.string().exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportHtmlBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/export/html/belege/{belegUuid}',
    tags: ['export'],
    successDescription: 'A particular `Beleg` in its HTML representation.',
  })
  .input(z.object({ belegUuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportPdfBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/export/pdf/belege/{belegUuid}',
    tags: ['export'],
    successDescription: 'A particular `Beleg` in its PDF representation.',
  })
  .input(z.object({ belegUuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportQrBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/export/qr/belege/{belegUuid}',
    tags: ['export'],
    successDescription: 'The RKSV QR-Code as PNG file.',
  })
  .input(z.object({ belegUuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportThermalPrintBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/export/thermal-print/belege/{belegUuid}',
    tags: ['export'],
    successDescription: 'A particular `Beleg` in its ESC/POS or STAR representation.',
  })
  .input(
    z.object({
      belegUuid: z.string(),
      qr: z.stringbool().default(true).exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(42)
        .exactOptional(),
      dialect: z.enum(['escpos', 'escposlite', 'star', 'text']).default('escpos').exactOptional(),
      encoding: z.enum(['raw', 'base64']).default('raw').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportXlsRegistrierkassenRegistrierkasseUuidBelege = os
  .route({
    method: 'GET',
    path: '/export/xls/registrierkassen/{registrierkasseUuid}/belege',
    tags: ['export'],
    successDescription:
      'The exported data of a particular `Registrierkasse` in its Microsoft Excel representation.',
  })
  .input(
    z.object({
      registrierkasseUuid: z.string(),
      before: z.string().exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
