import { os } from '@orpc/server'
import { type } from 'arktype'

export const getWageprojectionCladataCollectiveLaborAgreementId = os
  .route({
    method: 'GET',
    path: '/wageprojection/cladata/{collectiveLaborAgreementId}',
    tags: ['Wage projection'],
    summary: 'Wage projection Collective labor agreements defaults',
    description:
      '__Activity name :__ GetClaDataForWageProjectionByCollectiveLaborAgreementId\n\nGet de configuration of a specific Collective labor agreement. This configuration (data) can then be used (as input) to perform a wage calculation or wage projection with.\n',
  })
  .input(
    type({
      collectiveLaborAgreementId: type('string.uuid'),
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

export const getWageprojectionCollectivelaboragreements = os
  .route({
    method: 'GET',
    path: '/wageprojection/collectivelaboragreements',
    tags: ['Wage projection'],
    summary: 'List of collective labor agreements (CLA)',
    description:
      '__Activity name :__ GetCollectiveLaborAgreementsByUserId\n\nGet a list of all collective labor agreements (CLA) accessible to the current user\n',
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
