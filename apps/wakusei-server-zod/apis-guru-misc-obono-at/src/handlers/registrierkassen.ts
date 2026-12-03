import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BelegSchema,
  BelegeSchema,
  MonatsbelegSchema,
  PostenSchema,
  RabattSchema,
  RegistrierkasseSchema,
  ZahlungSchema,
} from '../components'

export const getRegistrierkassenRegistrierkasseUuid = os
  .route({
    method: 'GET',
    path: '/registrierkassen/{registrierkasseUuid}',
    tags: ['registrierkasse'],
    description: 'Returns information about a particular `Registrierkasse`.',
    successDescription: 'Information about a particular `Registrierkasse`.',
  })
  .input(z.object({ registrierkasseUuid: z.string() }))
  .output(RegistrierkasseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistrierkassenRegistrierkasseUuidAbschluss = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrierkassenRegistrierkasseUuidBelege = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      before: z.string().exactOptional(),
      after: z.string().exactOptional(),
      gte: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      lte: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(BelegeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrierkassenRegistrierkasseUuidBelegeBelegUuid = os
  .route({
    method: 'GET',
    path: '/registrierkassen/{registrierkasseUuid}/belege/{belegUuid}',
    tags: ['beleg'],
    description: 'Retrieves a particular `Beleg` from the "Datenerfassungsprotokoll".',
    successDescription: 'The requested `Beleg` resource.',
  })
  .input(z.object({ registrierkasseUuid: z.string(), belegUuid: z.string() }))
  .output(BelegSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRegistrierkassenRegistrierkasseUuidBelegeBelegUuid = os
  .route({
    method: 'PUT',
    path: '/registrierkassen/{registrierkasseUuid}/belege/{belegUuid}',
    tags: ['beleg'],
    description: 'Signs a receipt and stores it in the "Datenerfassungsprotokoll".',
    successStatus: 201,
    successDescription: 'The `Beleg` has been signed and added to the "Datenerfassungsprotokoll".',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrierkassenRegistrierkasseUuidDep = os
  .route({
    method: 'GET',
    path: '/registrierkassen/{registrierkasseUuid}/dep',
    tags: ['registrierkasse'],
    description: 'Generates a DEP file.',
    successDescription: 'The DEP file.',
  })
  .input(z.object({ registrierkasseUuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegistrierkassenRegistrierkasseUuidMonatsbelege = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      month: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(MonatsbelegSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
