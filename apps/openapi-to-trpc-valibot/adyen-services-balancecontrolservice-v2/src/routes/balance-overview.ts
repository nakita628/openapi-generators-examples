import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CompanyBalancesSchema, MerchantBalanceSchema } from '../components'

const t = initTRPC.create()

export const balanceOverviewRouter = t.router({
  getBalanceOverviewCompaniesCompanyAccountCodeBalances: t.procedure
    .input(
      v.object({
        companyAccountCode: v.string(),
        currency: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(CompanyBalancesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceOverviewMerchantsMerchantAccountCodeBalances: t.procedure
    .input(
      v.object({
        merchantAccountCode: v.string(),
        currency: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(MerchantBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
