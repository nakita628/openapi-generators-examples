import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const registrierkassenRouter = t.router({
  getRegistrierkassenRegistrierkasseUuid: t.procedure
    .input(z.object({ registrierkasseUuid: z.string() }))
    .output(RegistrierkasseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistrierkassenRegistrierkasseUuidAbschluss: t.procedure
    .input(
      z.object({
        registrierkasseUuid: z.string(),
        'Abschluss-Beginn-Datum-Uhrzeit': z.string(),
        'Abschluss-Ende-Datum-Uhrzeit': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      z.object({
        registrierkasseUuid: z.string(),
        format: z.enum(['export', 'beleg', 'uuidlist']).default('export'),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().default(0).exactOptional(),
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
        gte: z.int().exactOptional(),
        lte: z.int().exactOptional(),
      }),
    )
    .output(BelegeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidBelegeBelegUuid: t.procedure
    .input(z.object({ registrierkasseUuid: z.string(), belegUuid: z.string() }))
    .output(BelegSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistrierkassenRegistrierkasseUuidBelegeBelegUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidDep: t.procedure
    .input(z.object({ registrierkasseUuid: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidMonatsbelege: t.procedure
    .input(
      z.object({
        registrierkasseUuid: z.string(),
        year: z.int().exactOptional(),
        month: z.int().exactOptional(),
      }),
    )
    .output(z.array(MonatsbelegSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
