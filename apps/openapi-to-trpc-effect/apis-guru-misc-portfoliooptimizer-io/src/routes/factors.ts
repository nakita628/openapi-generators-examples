import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const factorsRouter = t.router({
  postFactorsResidualization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          factors: Schema.Array(
            Schema.Struct({
              factorReturns: Schema.Array(Schema.Number)
                .check(Schema.isMinLength(2))
                .annotate({
                  description:
                    'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
                }),
            }),
          ).check(Schema.isMinLength(2)),
          residualizedFactor: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({ description: 'The index of the factor to residualize' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          residualizedFactorReturns: Schema.Array(Schema.Number).annotate({
            description:
              'residualizedFactorReturns[t] is the return of the residualized factor at the time t',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
