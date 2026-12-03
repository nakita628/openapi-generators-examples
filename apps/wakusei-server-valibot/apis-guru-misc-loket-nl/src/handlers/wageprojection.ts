import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      collectiveLaborAgreementId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      filter: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
      ),
      orderBy: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^-?\w+(,-?\w+)*$/)),
          v.metadata({ examples: ['-companyName,address.houseNumber'] }),
        ),
      ),
      pageNumber: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [2], default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '250',
          ),
          v.metadata({ examples: [20], default: 250 }),
        ),
      ),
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
    v.object({
      filter: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
      ),
      orderBy: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^-?\w+(,-?\w+)*$/)),
          v.metadata({ examples: ['-companyName,address.houseNumber'] }),
        ),
      ),
      pageNumber: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [2], default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '250',
          ),
          v.metadata({ examples: [20], default: 250 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
