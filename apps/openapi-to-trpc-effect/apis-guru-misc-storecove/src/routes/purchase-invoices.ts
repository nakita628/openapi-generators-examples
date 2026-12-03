import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PurchaseInvoiceSchema, PurchaseInvoiceUblSchema } from '../components'

const t = initTRPC.create()

export const purchaseInvoicesRouter = t.router({
  getPurchaseInvoicesGuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.check(Schema.isUUID()),
          pmv: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseInvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseInvoicesGuidPackaging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.check(Schema.isUUID()),
          packaging: Schema.Literals(['json', 'ubl', 'original']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          pmv: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseInvoiceUblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseInvoicesGuidPackagingPackageVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.check(Schema.isUUID()),
          packaging: Schema.Literal('ubl').pipe(Schema.withDecodingDefault(Effect.succeed('ubl'))),
          package_version: Schema.Literals([
            'si11',
            'si12',
            'si20',
            'aunz',
            'sg',
            'jp',
            'en16931',
            'original',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('si11'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseInvoiceUblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
