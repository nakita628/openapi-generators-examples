import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CashValidationResponseSchema } from '../components'

const t = initTRPC.create()

export const CashValidationRouter = t.router({
  getCashValidation: t.procedure
    .input(
      v.partial(
        v.object({ balanceDate: v.string(), asAtSystemDate: v.string(), beginDate: v.string() }),
      ),
    )
    .output(v.array(CashValidationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
