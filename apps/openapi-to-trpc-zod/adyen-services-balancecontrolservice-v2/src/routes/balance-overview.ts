import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CompanyBalancesSchema, MerchantBalanceSchema } from '../components'

const t = initTRPC.create()

export const balanceOverviewRouter = t.router({
  getBalanceOverviewCompaniesCompanyAccountCodeBalances: t.procedure
    .input(z.object({ companyAccountCode: z.string(), currency: z.string().min(1) }))
    .output(CompanyBalancesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalanceOverviewMerchantsMerchantAccountCodeBalances: t.procedure
    .input(z.object({ merchantAccountCode: z.string(), currency: z.string().min(1) }))
    .output(MerchantBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
