import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAchmeainsurancecontracts = os
  .route({
    method: 'GET',
    path: '/achmeainsurancecontracts',
    tags: ['Achmea'],
    summary: 'list of insurance contracts',
    description:
      '__Activity name :__ GetAchmeaInsuranceContractsByUserId\nGet a list of all Achmea insurance contracts accessible to the current user\n',
  })
  .input(
    type({
      'filter?': type('string'),
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAchmeainsurancecontractsAchmeaInsuranceContractIdInsuredwagecalculationpercentages =
  os
    .route({
      method: 'GET',
      path: '/achmeainsurancecontracts/{achmeaInsuranceContractId}/insuredwagecalculationpercentages',
      tags: ['Achmea'],
      summary: 'list of wage percentages for an insurance contract',
      description:
        '__Activity name :__ GetWagePercentagesByAchmeaInsuranceContractId\n\nGet a list of all wage percentages (year-end bonus and holiday allowance percentages) for an Achmea insurance contract.\n',
    })
    .input(
      type({
        achmeaInsuranceContractId: type('string.uuid'),
        'filter?': type('string'),
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
