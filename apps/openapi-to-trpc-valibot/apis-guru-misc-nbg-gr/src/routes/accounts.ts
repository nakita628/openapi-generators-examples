import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadAccount5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBalances: t.procedure
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadBalance1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBeneficiaries: t.procedure
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadBeneficiary5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdParties: t.procedure
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadParty3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdParty: t.procedure
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadParty2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdScheduledPayments: t.procedure
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadScheduledPayment3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStandingOrders: t.procedure
    .input(v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }))
    .output(OBReadStandingOrder6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatements: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        fromStatementDateTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
        ),
        toStatementDateTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
        ),
      }),
    )
    .output(OBReadStatement2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementId: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
      }),
    )
    .output(OBReadStatement2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementIdFile: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdStatementsStatementIdTransactions: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
      }),
    )
    .output(OBReadTransaction6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdTransactions: t.procedure
    .input(
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        fromBookingDateTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
        ),
        toBookingDateTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
        ),
      }),
    )
    .output(OBReadTransaction6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
