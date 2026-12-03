import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OBReadAccount5Schema,
  OBReadBalance1Schema,
  OBReadBeneficiary5Schema,
  OBReadParty2Schema,
  OBReadParty3Schema,
  OBReadScheduledPayment3Schema,
  OBReadStandingOrder6Schema,
  OBReadStatement2Schema,
  OBReadTransaction6Schema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure.output(OBReadAccount5Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountId: t.procedure
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
    .output(OBReadAccount5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBalances: t.procedure
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
    .output(OBReadBalance1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBeneficiaries: t.procedure
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
    .output(OBReadBeneficiary5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdParties: t.procedure
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
    .output(OBReadParty3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdParty: t.procedure
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
    .output(OBReadParty2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdScheduledPayments: t.procedure
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
    .output(OBReadScheduledPayment3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStandingOrders: t.procedure
    .input(z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }))
    .output(OBReadStandingOrder6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatements: t.procedure
    .input(
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        fromStatementDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
        toStatementDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
      }),
    )
    .output(OBReadStatement2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementId: t.procedure
    .input(
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        statementId: z.string().nullable().meta({ description: 'StatementId' }),
      }),
    )
    .output(OBReadStatement2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementIdFile: t.procedure
    .input(
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        statementId: z.string().nullable().meta({ description: 'StatementId' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementIdTransactions: t.procedure
    .input(
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        statementId: z.string().nullable().meta({ description: 'StatementId' }),
      }),
    )
    .output(OBReadTransaction6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdTransactions: t.procedure
    .input(
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        fromBookingDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
        toBookingDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
      }),
    )
    .output(OBReadTransaction6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
