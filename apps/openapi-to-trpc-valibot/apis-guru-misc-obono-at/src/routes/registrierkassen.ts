import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BelegSchema,
  BelegeSchema,
  MonatsbelegSchema,
  PostenSchema,
  RabattSchema,
  RegistrierkasseSchema,
  ZahlungSchema,
} from '../components'

const t = initTRPC.create()

export const registrierkassenRouter = t.router({
  getRegistrierkassenRegistrierkasseUuid: t.procedure
    .input(v.object({ registrierkasseUuid: v.string() }))
    .output(RegistrierkasseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistrierkassenRegistrierkasseUuidAbschluss: t.procedure
    .input(
      v.object({
        registrierkasseUuid: v.string(),
        'Abschluss-Beginn-Datum-Uhrzeit': v.string(),
        'Abschluss-Ende-Datum-Uhrzeit': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      v.object({
        registrierkasseUuid: v.string(),
        format: v.optional(v.picklist(['export', 'beleg', 'uuidlist']), 'export'),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
        gte: v.optional(v.pipe(v.number(), v.integer())),
        lte: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(BelegeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidBelegeBelegUuid: t.procedure
    .input(v.object({ registrierkasseUuid: v.string(), belegUuid: v.string() }))
    .output(BelegSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistrierkassenRegistrierkasseUuidBelegeBelegUuid: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidDep: t.procedure
    .input(v.object({ registrierkasseUuid: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidMonatsbelege: t.procedure
    .input(
      v.object({
        registrierkasseUuid: v.string(),
        year: v.optional(v.pipe(v.number(), v.integer())),
        month: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(MonatsbelegSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
