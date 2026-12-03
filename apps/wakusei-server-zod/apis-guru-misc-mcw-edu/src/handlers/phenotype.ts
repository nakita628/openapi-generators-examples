import { os } from '@orpc/server'
import * as z from 'zod'

export const getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString = os
  .route({
    method: 'GET',
    path: '/phenotype/phenominer/chart/{speciesTypeKey}/{refRgdId}/{termString}',
    tags: ['Quantitative Phenotype'],
    summary:
      'Return a list of quantitative phenotypes values based on a combination of Clinical Measurement, Experimental Condition, Rat Strain, and/or Measurement Method ontology terms.  Results will be all records that match all terms submitted.  Ontology ids should be submitted as a comma delimited list (ex. RS:0000029,CMO:0000155,CMO:0000139).  Species type is an integer value (3=rat, 4=chinchilla).  Reference RGD ID for a study works like a filter.',
  })
  .input(
    z.object({
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      refRgdId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      termString: z.string(),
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
    z.object({
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      termString: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
