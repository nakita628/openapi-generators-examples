import { os } from '@orpc/server'
import * as z from 'zod'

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
      z.object({
        achmeaInsuranceContractId: z.uuid(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
