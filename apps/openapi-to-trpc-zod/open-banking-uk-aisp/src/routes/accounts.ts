import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getAccounts: t.procedure.output(OBReadAccount6Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountId: t.procedure
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadAccount6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBalances: t.procedure
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadBalance1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBeneficiaries: t.procedure
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadBeneficiary5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdDirectDebits: t.procedure
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadDirectDebit2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdOffers: t.procedure
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadOffer1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdParties: t.procedure
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadParty3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdParty: t.procedure
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadParty2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdProduct: t.procedure
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadProduct2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdScheduledPayments: t.procedure
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadScheduledPayment3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStandingOrders: t.procedure
    .input(z.object({ AccountId: z.string() }))
    .output(OBReadStandingOrder6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatements: t.procedure
    .input(
      z.object({
        AccountId: z.string(),
        fromStatementDateTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00'] })
          .exactOptional(),
        toStatementDateTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59'] })
          .exactOptional(),
      }),
    )
    .output(OBReadStatement2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementId: t.procedure
    .input(z.object({ StatementId: z.string(), AccountId: z.string() }))
    .output(OBReadStatement2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementIdFile: t.procedure
    .input(z.object({ StatementId: z.string(), AccountId: z.string() }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementIdTransactions: t.procedure
    .input(z.object({ StatementId: z.string(), AccountId: z.string() }))
    .output(OBReadTransaction6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdTransactions: t.procedure
    .input(
      z.object({
        AccountId: z.string(),
        fromBookingDateTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00'] })
          .exactOptional(),
        toBookingDateTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59'] })
          .exactOptional(),
      }),
    )
    .output(OBReadTransaction6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
