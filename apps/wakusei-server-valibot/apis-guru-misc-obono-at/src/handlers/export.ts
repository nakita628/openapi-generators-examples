import { os } from '@orpc/server'
import * as v from 'valibot'

export const getExportCsvRegistrierkassenRegistrierkasseUuidBelege = os
  .route({
    method: 'GET',
    path: '/export/csv/registrierkassen/{registrierkasseUuid}/belege',
    tags: ['export'],
    successDescription:
      'The exported data of a particular `Registrierkasse` in its CSV representation.',
  })
  .input(
    v.object({
      registrierkasseUuid: v.string(),
      before: v.optional(v.string()),
      after: v.optional(v.string()),
      posten: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      registrierkasseUuid: v.string(),
      before: v.optional(v.string()),
      after: v.optional(v.string()),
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
    v.object({
      registrierkasseUuid: v.string(),
      before: v.optional(v.string()),
      after: v.optional(v.string()),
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
    v.object({
      registrierkasseUuid: v.string(),
      before: v.optional(v.string()),
      after: v.optional(v.string()),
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
  .input(v.object({ belegUuid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportPdfBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/export/pdf/belege/{belegUuid}',
    tags: ['export'],
    successDescription: 'A particular `Beleg` in its PDF representation.',
  })
  .input(v.object({ belegUuid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportQrBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/export/qr/belege/{belegUuid}',
    tags: ['export'],
    successDescription: 'The RKSV QR-Code as PNG file.',
  })
  .input(v.object({ belegUuid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportThermalPrintBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/export/thermal-print/belege/{belegUuid}',
    tags: ['export'],
    successDescription: 'A particular `Beleg` in its ESC/POS or STAR representation.',
  })
  .input(
    v.object({
      belegUuid: v.string(),
      qr: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      width: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '42',
          ),
          v.metadata({ default: 42 }),
        ),
      ),
      dialect: v.optional(
        v.optional(v.picklist(['escpos', 'escposlite', 'star', 'text']), 'escpos'),
      ),
      encoding: v.optional(v.optional(v.picklist(['raw', 'base64']), 'raw')),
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
    v.object({
      registrierkasseUuid: v.string(),
      before: v.optional(v.string()),
      after: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
