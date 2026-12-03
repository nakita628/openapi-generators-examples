import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      collectiveLaborAgreementId: z.uuid(),
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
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
    z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
