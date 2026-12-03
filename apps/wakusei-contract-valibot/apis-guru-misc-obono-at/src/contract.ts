import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ belegUuid: v.string() }))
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
      v.object({
        registrierkasseUuid: v.string(),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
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
      v.object({
        registrierkasseUuid: v.string(),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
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
      v.object({
        registrierkasseUuid: v.string(),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    ),
  getExportHtmlBelegeBelegUuid: oc
    .route({
      method: 'GET',
      path: '/export/html/belege/{belegUuid}',
      tags: ['export'],
      successDescription: 'A particular `Beleg` in its HTML representation.',
    })
    .input(v.object({ belegUuid: v.string() })),
  getExportPdfBelegeBelegUuid: oc
    .route({
      method: 'GET',
      path: '/export/pdf/belege/{belegUuid}',
      tags: ['export'],
      successDescription: 'A particular `Beleg` in its PDF representation.',
    })
    .input(v.object({ belegUuid: v.string() })),
  getExportQrBelegeBelegUuid: oc
    .route({
      method: 'GET',
      path: '/export/qr/belege/{belegUuid}',
      tags: ['export'],
      successDescription: 'The RKSV QR-Code as PNG file.',
    })
    .input(v.object({ belegUuid: v.string() })),
  getExportThermalPrintBelegeBelegUuid: oc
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
      v.object({
        registrierkasseUuid: v.string(),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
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
    .input(v.object({ registrierkasseUuid: v.string() }))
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
      v.object({
        registrierkasseUuid: v.string(),
        'Abschluss-Beginn-Datum-Uhrzeit': v.string(),
        'Abschluss-Ende-Datum-Uhrzeit': v.string(),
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
      v.object({
        registrierkasseUuid: v.string(),
        format: v.optional(v.picklist(['export', 'beleg', 'uuidlist']), 'export'),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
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
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
        gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    .input(v.object({ registrierkasseUuid: v.string(), belegUuid: v.string() }))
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
      v.object({
        registrierkasseUuid: v.string(),
        belegUuid: v.string(),
        'Externer-Beleg-Belegkreis': v.optional(v.string()),
        'Externer-Beleg-Bezeichnung': v.optional(v.string()),
        'Externer-Beleg-Referenz': v.optional(v.string()),
        Kunde: v.optional(v.string()),
        Notizen: v.optional(v.array(v.string())),
        Posten: v.optional(v.array(PostenSchema)),
        Rabatte: v.optional(v.array(RabattSchema)),
        Storno: v.optional(v.pipe(v.boolean(), v.description('Storno?'))),
        'Storno-Beleg-UUID': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The `Beleg-UUID` property of the `Beleg` to be cancelled'),
          ),
        ),
        'Storno-Text': v.optional(v.string()),
        Training: v.optional(v.pipe(v.boolean(), v.description('Training?'))),
        'Unternehmen-Adresse1': v.optional(v.string()),
        'Unternehmen-Adresse2': v.optional(v.string()),
        'Unternehmen-Fusszeile': v.optional(v.string()),
        'Unternehmen-ID': v.optional(v.string()),
        'Unternehmen-ID-Typ': v.optional(v.picklist(['steuernummer', 'uid', 'gln'])),
        'Unternehmen-Kopfzeile': v.optional(v.string()),
        'Unternehmen-Name': v.optional(v.string()),
        'Unternehmen-Ort': v.optional(v.string()),
        'Unternehmen-PLZ': v.optional(v.string()),
        Zahlungen: v.optional(v.array(ZahlungSchema)),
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
    .input(v.object({ registrierkasseUuid: v.string() })),
  getRegistrierkassenRegistrierkasseUuidMonatsbelege: oc
    .route({
      method: 'GET',
      path: '/registrierkassen/{registrierkasseUuid}/monatsbelege',
      tags: ['monatsbelege'],
      description: 'Returns a list of `Monatsbelege`.',
      successDescription: 'Information about `Monatsbelege`.',
    })
    .input(
      v.object({
        registrierkasseUuid: v.string(),
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        month: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(MonatsbelegSchema)),
}
