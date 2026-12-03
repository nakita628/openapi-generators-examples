import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString = os
  .route({
    method: 'GET',
    path: '/phenotype/phenominer/chart/{speciesTypeKey}/{refRgdId}/{termString}',
    tags: ['Quantitative Phenotype'],
    summary:
      'Return a list of quantitative phenotypes values based on a combination of Clinical Measurement, Experimental Condition, Rat Strain, and/or Measurement Method ontology terms.  Results will be all records that match all terms submitted.  Ontology ids should be submitted as a comma delimited list (ex. RS:0000029,CMO:0000155,CMO:0000139).  Species type is an integer value (3=rat, 4=chinchilla).  Reference RGD ID for a study works like a filter.',
  })
  .input(
    type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      refRgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      termString: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhenotypePhenominerChartSpeciesTypeKeyTermString = os
  .route({
    method: 'GET',
    path: '/phenotype/phenominer/chart/{speciesTypeKey}/{termString}',
    tags: ['Quantitative Phenotype'],
    summary:
      'Return a list of quantitative phenotypes values based on a combination of Clinical Measurement, Experimental Condition, Rat Strain, and/or Measurement Method ontology terms.  Results will be all records that match all terms submitted.  Ontology ids should be submitted as a comma delimited list (ex. RS:0000029,CMO:0000155,CMO:0000139).  Species type is an integer value (3=rat, 4=chinchilla)',
  })
  .input(
    type({
      speciesTypeKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      termString: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
