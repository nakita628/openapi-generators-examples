import { os } from '@orpc/server'
import { type } from 'arktype'

export const getExportCsvRegistrierkassenRegistrierkasseUuidBelege = os
  .route({
    method: 'GET',
    path: '/export/csv/registrierkassen/{registrierkasseUuid}/belege',
    tags: ['export'],
    successDescription:
      'The exported data of a particular `Registrierkasse` in its CSV representation.',
  })
  .input(
    type({
      registrierkasseUuid: type('string'),
      'before?': type('string'),
      'after?': type('string'),
      'posten?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      registrierkasseUuid: type('string'),
      'before?': type('string'),
      'after?': type('string'),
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
    type({
      registrierkasseUuid: type('string'),
      'before?': type('string'),
      'after?': type('string'),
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
    type({
      registrierkasseUuid: type('string'),
      'before?': type('string'),
      'after?': type('string'),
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
  .input(type({ belegUuid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportPdfBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/export/pdf/belege/{belegUuid}',
    tags: ['export'],
    successDescription: 'A particular `Beleg` in its PDF representation.',
  })
  .input(type({ belegUuid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportQrBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/export/qr/belege/{belegUuid}',
    tags: ['export'],
    successDescription: 'The RKSV QR-Code as PNG file.',
  })
  .input(type({ belegUuid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportThermalPrintBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/export/thermal-print/belege/{belegUuid}',
    tags: ['export'],
    successDescription: 'A particular `Beleg` in its ESC/POS or STAR representation.',
  })
  .input(
    type({
      belegUuid: type('string'),
      'qr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'dialect?': type("'escpos' | 'escposlite' | 'star' | 'text'"),
      'encoding?': type("'raw' | 'base64'"),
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
    type({
      registrierkasseUuid: type('string'),
      'before?': type('string'),
      'after?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
