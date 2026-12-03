import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ registrierkasseUuid: type('string') }))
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
    type({
      registrierkasseUuid: type('string'),
      'Abschluss-Beginn-Datum-Uhrzeit': type('string'),
      'Abschluss-Ende-Datum-Uhrzeit': type('string'),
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
  .input(type({ registrierkasseUuid: type('string'), belegUuid: type('string') }))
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
  .input(type({ registrierkasseUuid: type('string') }))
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
  .output(type(MonatsbelegSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
