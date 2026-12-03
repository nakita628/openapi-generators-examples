import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const factorsRouter = t.router({
  postFactorsResidualization: t.procedure
    .input(
      z.object({
        factors: z
          .array(
            z.object({
              factorReturns: z
                .array(z.number())
                .min(2)
                .meta({
                  description:
                    'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
                }),
            }),
          )
          .min(2),
        residualizedFactor: z
          .int()
          .min(1)
          .meta({ description: 'The index of the factor to residualize' }),
      }),
    )
    .output(
      z.object({
        residualizedFactorReturns: z
          .array(z.number())
          .meta({
            description:
              'residualizedFactorReturns[t] is the return of the residualized factor at the time t',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
