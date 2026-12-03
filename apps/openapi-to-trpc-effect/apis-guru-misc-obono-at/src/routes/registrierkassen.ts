import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })))
    .output(Schema.toStandardSchemaV1(RegistrierkasseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistrierkassenRegistrierkasseUuidAbschluss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrierkasseUuid: Schema.String,
          'Abschluss-Beginn-Datum-Uhrzeit': Schema.String,
          'Abschluss-Ende-Datum-Uhrzeit': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrierkasseUuid: Schema.String,
          format: Schema.Literals(['export', 'beleg', 'uuidlist']).pipe(
            Schema.withDecodingDefault(Effect.succeed('export')),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BelegeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidBelegeBelegUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ registrierkasseUuid: Schema.String, belegUuid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BelegSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistrierkassenRegistrierkasseUuidBelegeBelegUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrierkasseUuid: Schema.String,
          belegUuid: Schema.String,
          'Externer-Beleg-Belegkreis': Schema.optionalKey(Schema.String),
          'Externer-Beleg-Bezeichnung': Schema.optionalKey(Schema.String),
          'Externer-Beleg-Referenz': Schema.optionalKey(Schema.String),
          Kunde: Schema.optionalKey(Schema.String),
          Notizen: Schema.optionalKey(Schema.Array(Schema.String)),
          Posten: Schema.optionalKey(Schema.Array(PostenSchema)),
          Rabatte: Schema.optionalKey(Schema.Array(RabattSchema)),
          Storno: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Storno?' })),
          'Storno-Beleg-UUID': Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The `Beleg-UUID` property of the `Beleg` to be cancelled',
            }),
          ),
          'Storno-Text': Schema.optionalKey(Schema.String),
          Training: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Training?' })),
          'Unternehmen-Adresse1': Schema.optionalKey(Schema.String),
          'Unternehmen-Adresse2': Schema.optionalKey(Schema.String),
          'Unternehmen-Fusszeile': Schema.optionalKey(Schema.String),
          'Unternehmen-ID': Schema.optionalKey(Schema.String),
          'Unternehmen-ID-Typ': Schema.optionalKey(Schema.Literals(['steuernummer', 'uid', 'gln'])),
          'Unternehmen-Kopfzeile': Schema.optionalKey(Schema.String),
          'Unternehmen-Name': Schema.optionalKey(Schema.String),
          'Unternehmen-Ort': Schema.optionalKey(Schema.String),
          'Unternehmen-PLZ': Schema.optionalKey(Schema.String),
          Zahlungen: Schema.optionalKey(Schema.Array(ZahlungSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidDep: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidMonatsbelege: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registrierkasseUuid: Schema.String,
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonatsbelegSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
