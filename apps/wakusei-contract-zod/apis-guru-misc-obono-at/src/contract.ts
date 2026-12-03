import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ belegUuid: z.string() }))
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
      z.object({
        registrierkasseUuid: z.string(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
        posten: z.stringbool().exactOptional(),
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
      z.object({
        registrierkasseUuid: z.string(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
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
      z.object({
        registrierkasseUuid: z.string(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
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
      z.object({
        registrierkasseUuid: z.string(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
  getExportHtmlBelegeBelegUuid: oc
    .route({
      method: 'GET',
      path: '/export/html/belege/{belegUuid}',
      tags: ['export'],
      successDescription: 'A particular `Beleg` in its HTML representation.',
    })
    .input(z.object({ belegUuid: z.string() })),
  getExportPdfBelegeBelegUuid: oc
    .route({
      method: 'GET',
      path: '/export/pdf/belege/{belegUuid}',
      tags: ['export'],
      successDescription: 'A particular `Beleg` in its PDF representation.',
    })
    .input(z.object({ belegUuid: z.string() })),
  getExportQrBelegeBelegUuid: oc
    .route({
      method: 'GET',
      path: '/export/qr/belege/{belegUuid}',
      tags: ['export'],
      successDescription: 'The RKSV QR-Code as PNG file.',
    })
    .input(z.object({ belegUuid: z.string() })),
  getExportThermalPrintBelegeBelegUuid: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(42)
          .exactOptional(),
        dialect: z.enum(['escpos', 'escposlite', 'star', 'text']).default('escpos').exactOptional(),
        encoding: z.enum(['raw', 'base64']).default('raw').exactOptional(),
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
      z.object({
        registrierkasseUuid: z.string(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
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
    .input(z.object({ registrierkasseUuid: z.string() }))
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
      z.object({
        registrierkasseUuid: z.string(),
        'Abschluss-Beginn-Datum-Uhrzeit': z.string(),
        'Abschluss-Ende-Datum-Uhrzeit': z.string(),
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
      z.object({
        registrierkasseUuid: z.string(),
        format: z.enum(['export', 'beleg', 'uuidlist']).default('export'),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
        gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ registrierkasseUuid: z.string(), belegUuid: z.string() }))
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
      z.object({
        registrierkasseUuid: z.string(),
        belegUuid: z.string(),
        'Externer-Beleg-Belegkreis': z.string().exactOptional(),
        'Externer-Beleg-Bezeichnung': z.string().exactOptional(),
        'Externer-Beleg-Referenz': z.string().exactOptional(),
        Kunde: z.string().exactOptional(),
        Notizen: z.array(z.string()).exactOptional(),
        Posten: z.array(PostenSchema).exactOptional(),
        Rabatte: z.array(RabattSchema).exactOptional(),
        Storno: z.boolean().meta({ description: 'Storno?' }).exactOptional(),
        'Storno-Beleg-UUID': z
          .uuid()
          .meta({ description: 'The `Beleg-UUID` property of the `Beleg` to be cancelled' })
          .exactOptional(),
        'Storno-Text': z.string().exactOptional(),
        Training: z.boolean().meta({ description: 'Training?' }).exactOptional(),
        'Unternehmen-Adresse1': z.string().exactOptional(),
        'Unternehmen-Adresse2': z.string().exactOptional(),
        'Unternehmen-Fusszeile': z.string().exactOptional(),
        'Unternehmen-ID': z.string().exactOptional(),
        'Unternehmen-ID-Typ': z.enum(['steuernummer', 'uid', 'gln']).exactOptional(),
        'Unternehmen-Kopfzeile': z.string().exactOptional(),
        'Unternehmen-Name': z.string().exactOptional(),
        'Unternehmen-Ort': z.string().exactOptional(),
        'Unternehmen-PLZ': z.string().exactOptional(),
        Zahlungen: z.array(ZahlungSchema).exactOptional(),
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
    .input(z.object({ registrierkasseUuid: z.string() })),
  getRegistrierkassenRegistrierkasseUuidMonatsbelege: oc
    .route({
      method: 'GET',
      path: '/registrierkassen/{registrierkasseUuid}/monatsbelege',
      tags: ['monatsbelege'],
      description: 'Returns a list of `Monatsbelege`.',
      successDescription: 'Information about `Monatsbelege`.',
    })
    .input(
      z.object({
        registrierkasseUuid: z.string(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        month: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(MonatsbelegSchema)),
}
