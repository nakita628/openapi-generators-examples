import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/activeObject/{speciesTypeKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count of active objects by type, for specified species and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/geneType/{speciesTypeKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count of gene types, for specified species and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/objectStatus/{speciesTypeKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count of objects with given status, for specified species and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/objectWithRefSeq/{speciesTypeKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary:
      'Count of objects with reference sequence(s), by object type, for specified species and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/objectWithReference/{speciesTypeKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count of objects with reference, by object type, for specified species and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/objectWithXdb/{speciesTypeKey}/{objectKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary:
      'Count of objects with external database ids, by database id, for specified species, object type and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      objectKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/proteinInteraction/{speciesTypeKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count of protein interactions, for specified species and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/qtlInheritanceType/{speciesTypeKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count of strains, by qtl inheritance type, for specified species and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/retiredObject/{speciesTypeKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count of retired objects by type, for specified species and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/strainType/{speciesTypeKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count of strain types, for specified species and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/withdrawnObject/{speciesTypeKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count of withdrawn objects by type, for specified species and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCountXdbSpeciesTypeKeyDateYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/count/xdb/{speciesTypeKey}/{dateYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count of external database ids, for specied species and date',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/activeObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count difference of active objects, by type, for specified species and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/geneType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count difference of gene types, for specified species and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/objectStatus/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count difference of objects with given status, for specified species and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/objectWithRefSeq/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary:
      'Count difference of objects with reference sequence(s), by object type, for specified species and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/objectWithReference/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary:
      'Count difference of objects with reference, by object type, for specified species and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/objectWithXdb/{speciesTypeKey}/{objectKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary:
      'Count difference of objects with external database ids, by database id, for specified species, object type and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      objectKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/proteinInteraction/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count difference of protein interactions, for specified species and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/qtlInheritanceType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary:
      'Count difference of strains, by qtl inheritance type, for specified species and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/retiredObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count difference of retired objects, by type, for specified species and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/strainType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count difference of strain types, for specified species and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/withdrawnObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count difference of withdrawn objects, by type, for specified species and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD = os
  .route({
    method: 'GET',
    path: '/stats/diff/xdb/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
    tags: ['Statistics'],
    summary: 'Count difference of external database ids, for specified species and date range',
  })
  .input(
    v.object({
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dateFromYYYYMMDD: v.string(),
      dateToYYYYMMDD: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsTermAccIdFilterAccId = os
  .route({
    method: 'GET',
    path: '/stats/term/{accId}/{filterAccId}',
    tags: ['Statistics'],
    summary: 'getTermStats',
  })
  .input(v.object({ accId: v.string(), filterAccId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
