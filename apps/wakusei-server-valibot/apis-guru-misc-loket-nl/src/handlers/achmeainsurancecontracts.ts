import { os } from '@orpc/server'
import * as v from 'valibot'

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
      v.object({
        achmeaInsuranceContractId: v.pipe(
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
