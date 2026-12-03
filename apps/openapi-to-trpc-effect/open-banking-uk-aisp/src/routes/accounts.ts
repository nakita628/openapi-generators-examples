import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  FileSchema,
  OBReadAccount6Schema,
  OBReadBalance1Schema,
  OBReadBeneficiary5Schema,
  OBReadDirectDebit2Schema,
  OBReadOffer1Schema,
  OBReadParty2Schema,
  OBReadParty3Schema,
  OBReadProduct2Schema,
  OBReadScheduledPayment3Schema,
  OBReadStandingOrder6Schema,
  OBReadStatement2Schema,
  OBReadTransaction6Schema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure.output(Schema.toStandardSchemaV1(OBReadAccount6Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBReadAccount6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBalances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBReadBalance1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBeneficiaries: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBReadBeneficiary5Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdDirectDebits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBReadDirectDebit2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdOffers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBReadOffer1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdParties: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBReadParty3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdParty: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBReadParty2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdProduct: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBReadProduct2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdScheduledPayments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBReadScheduledPayment3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStandingOrders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBReadStandingOrder6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountId: Schema.String,
          fromStatementDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-01T00:00:00'] }),
          ),
          toStatementDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-12-31T23:59:59'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OBReadStatement2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ StatementId: Schema.String, AccountId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OBReadStatement2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementIdFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ StatementId: Schema.String, AccountId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ StatementId: Schema.String, AccountId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OBReadTransaction6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountId: Schema.String,
          fromBookingDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-01T00:00:00'] }),
          ),
          toBookingDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-12-31T23:59:59'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OBReadTransaction6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
