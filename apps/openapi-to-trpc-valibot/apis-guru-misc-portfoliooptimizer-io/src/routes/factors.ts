import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const factorsRouter = t.router({
  postFactorsResidualization: t.procedure
    .input(
      v.object({
        factors: v.pipe(
          v.array(
            v.object({
              factorReturns: v.pipe(
                v.pipe(v.array(v.number()), v.minLength(2)),
                v.description(
                  'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
                ),
              ),
            }),
          ),
          v.minLength(2),
        ),
        residualizedFactor: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The index of the factor to residualize'),
        ),
      }),
    )
    .output(
      v.object({
        residualizedFactorReturns: v.pipe(
          v.array(v.number()),
          v.description(
            'residualizedFactorReturns[t] is the return of the residualized factor at the time t',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
