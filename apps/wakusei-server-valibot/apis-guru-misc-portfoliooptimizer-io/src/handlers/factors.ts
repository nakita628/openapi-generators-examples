import { os } from '@orpc/server'
import * as v from 'valibot'

export const postFactorsResidualization = os
  .route({
    method: 'POST',
    path: '/factors/residualization',
    tags: ['Factors'],
    summary: 'Residualization',
    description:
      'Compute the residuals of a factor against a set of factors, using a returns-based linear regression analysis.\n\nReferences\n* [Factor Research, Factor Exposure Analysis: Exploring Residualization](https://insights.factorresearch.com/research-factor-exposure-analysis-exploring-residualization/)\n* [Catalina B. Garcia, Román Salmeron, Claudia Garcia & Jose Garcia (2019): Residualization: justification, properties and application, Journal of Applied Statistics](https://doi.org/10.1080/02664763.2019.1701638)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
