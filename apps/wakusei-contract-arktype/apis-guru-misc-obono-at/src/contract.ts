import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AuthResultSchema,
  BelegSchema,
  BelegeSchema,
  MonatsbelegSchema,
  PostenSchema,
  RabattSchema,
  RegistrierkasseSchema,
  ZahlungSchema,
} from './components'

export const contract = {
  getAuth: oc
    .route({
      method: 'GET',
      path: '/auth',
      tags: ['auth'],
      description: 'Request a JWT access token using your obono username and password.',
      successDescription:
        'The JWT `accessToken` to use for accessing secured resourced as well as the `registrierkassenUuid` of the corresponding "Registrierkasse".',
    })
    .output(AuthResultSchema),
  getBelegeBelegUuid: oc
    .route({
      method: 'GET',
      path: '/belege/{belegUuid}',
      tags: ['beleg'],
      description: 'Retrieves a particular `Beleg` from the "Datenerfassungsprotokoll".',
      successDescription: 'The requested `Beleg` resource.',
    })
    .input(type({ belegUuid: type('string') }))
    .output(BelegSchema),
  getExportCsvRegistrierkassenRegistrierkasseUuidBelege: oc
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
    ),
  getExportDep131RegistrierkassenRegistrierkasseUuidBelege: oc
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
    ),
  getExportDep7RegistrierkassenRegistrierkasseUuidBelege: oc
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
    ),
  getExportGobdRegistrierkassenRegistrierkasseUuid: oc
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
    ),
  getExportHtmlBelegeBelegUuid: oc
    .route({
      method: 'GET',
      path: '/export/html/belege/{belegUuid}',
      tags: ['export'],
      successDescription: 'A particular `Beleg` in its HTML representation.',
    })
    .input(type({ belegUuid: type('string') })),
  getExportPdfBelegeBelegUuid: oc
    .route({
      method: 'GET',
      path: '/export/pdf/belege/{belegUuid}',
      tags: ['export'],
      successDescription: 'A particular `Beleg` in its PDF representation.',
    })
    .input(type({ belegUuid: type('string') })),
  getExportQrBelegeBelegUuid: oc
    .route({
      method: 'GET',
      path: '/export/qr/belege/{belegUuid}',
      tags: ['export'],
      successDescription: 'The RKSV QR-Code as PNG file.',
    })
    .input(type({ belegUuid: type('string') })),
  getExportThermalPrintBelegeBelegUuid: oc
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
    ),
  getExportXlsRegistrierkassenRegistrierkasseUuidBelege: oc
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
    ),
  getRegistrierkassenRegistrierkasseUuid: oc
    .route({
      method: 'GET',
      path: '/registrierkassen/{registrierkasseUuid}',
      tags: ['registrierkasse'],
      description: 'Returns information about a particular `Registrierkasse`.',
      successDescription: 'Information about a particular `Registrierkasse`.',
    })
    .input(type({ registrierkasseUuid: type('string') }))
    .output(RegistrierkasseSchema),
  postRegistrierkassenRegistrierkasseUuidAbschluss: oc
    .route({
      method: 'POST',
      path: '/registrierkassen/{registrierkasseUuid}/abschluss',
      tags: ['beleg'],
      description: 'Generates an `Abschlussbeleg`.',
      successStatus: 201,
      successDescription:
        'The `Abschlussbeleg` has been created, signed and added to the "Datenerfassungsprotokoll".',
    })
    .input(
      type({
        registrierkasseUuid: type('string'),
        'Abschluss-Beginn-Datum-Uhrzeit': type('string'),
        'Abschluss-Ende-Datum-Uhrzeit': type('string'),
      }),
    ),
  getRegistrierkassenRegistrierkasseUuidBelege: oc
    .route({
      method: 'GET',
      path: '/registrierkassen/{registrierkasseUuid}/belege',
      tags: ['beleg'],
      description: 'Retrieves the `Beleg` collection from the "Datenerfassungsprotokoll".',
      successDescription: 'The `Beleg` collection from the "Datenerfassungsprotokoll".',
    })
    .input(
      type({
        registrierkasseUuid: type('string'),
        format: type("'export' | 'beleg' | 'uuidlist'"),
        'order?': type("'asc' | 'desc'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string'),
        'after?': type('string'),
        'gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(BelegeSchema),
  getRegistrierkassenRegistrierkasseUuidBelegeBelegUuid: oc
    .route({
      method: 'GET',
      path: '/registrierkassen/{registrierkasseUuid}/belege/{belegUuid}',
      tags: ['beleg'],
      description: 'Retrieves a particular `Beleg` from the "Datenerfassungsprotokoll".',
      successDescription: 'The requested `Beleg` resource.',
    })
    .input(type({ registrierkasseUuid: type('string'), belegUuid: type('string') }))
    .output(BelegSchema),
  putRegistrierkassenRegistrierkasseUuidBelegeBelegUuid: oc
    .route({
      method: 'PUT',
      path: '/registrierkassen/{registrierkasseUuid}/belege/{belegUuid}',
      tags: ['beleg'],
      description: 'Signs a receipt and stores it in the "Datenerfassungsprotokoll".',
      successStatus: 201,
      successDescription:
        'The `Beleg` has been signed and added to the "Datenerfassungsprotokoll".',
    })
    .input(
      type({
        registrierkasseUuid: type('string'),
        belegUuid: type('string'),
        'Externer-Beleg-Belegkreis?': type('string'),
        'Externer-Beleg-Bezeichnung?': type('string'),
        'Externer-Beleg-Referenz?': type('string'),
        'Kunde?': type('string'),
        'Notizen?': type('string[]'),
        'Posten?': type(PostenSchema).array(),
        'Rabatte?': type(RabattSchema).array(),
        'Storno?': type('boolean').describe('Storno?'),
        'Storno-Beleg-UUID?': type('string.uuid').describe(
          'The `Beleg-UUID` property of the `Beleg` to be cancelled',
        ),
        'Storno-Text?': type('string'),
        'Training?': type('boolean').describe('Training?'),
        'Unternehmen-Adresse1?': type('string'),
        'Unternehmen-Adresse2?': type('string'),
        'Unternehmen-Fusszeile?': type('string'),
        'Unternehmen-ID?': type('string'),
        'Unternehmen-ID-Typ?': type("'steuernummer' | 'uid' | 'gln'"),
        'Unternehmen-Kopfzeile?': type('string'),
        'Unternehmen-Name?': type('string'),
        'Unternehmen-Ort?': type('string'),
        'Unternehmen-PLZ?': type('string'),
        'Zahlungen?': type(ZahlungSchema).array(),
      }),
    ),
  getRegistrierkassenRegistrierkasseUuidDep: oc
    .route({
      method: 'GET',
      path: '/registrierkassen/{registrierkasseUuid}/dep',
      tags: ['registrierkasse'],
      description: 'Generates a DEP file.',
      successDescription: 'The DEP file.',
    })
    .input(type({ registrierkasseUuid: type('string') })),
  getRegistrierkassenRegistrierkasseUuidMonatsbelege: oc
    .route({
      method: 'GET',
      path: '/registrierkassen/{registrierkasseUuid}/monatsbelege',
      tags: ['monatsbelege'],
      description: 'Returns a list of `Monatsbelege`.',
      successDescription: 'Information about `Monatsbelege`.',
    })
    .input(
      type({
        registrierkasseUuid: type('string'),
        'year?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'month?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MonatsbelegSchema).array()),
}
