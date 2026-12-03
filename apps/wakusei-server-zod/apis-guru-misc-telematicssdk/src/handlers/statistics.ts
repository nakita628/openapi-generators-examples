import { os } from '@orpc/server'
import * as z from 'zod'

export const getStatisticsV1ScoringsConsolidated = os
  .route({
    method: 'GET',
    path: '/statistics/v1/Scorings/consolidated',
    tags: ['3. For back-end (Optional)', 'Consolidated safe scoring'],
    summary: '/v1/Scorings/consolidated',
    description: '/v1/Scorings/consolidated',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DeviceToken: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      StartDate: z
        .string()
        .meta({ examples: ['2021-01-17T01:04:22.840Z'] })
        .exactOptional(),
      EndDate: z
        .string()
        .meta({ examples: ['2021-01-18T01:04:22.840Z'] })
        .exactOptional(),
      Tag: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      InstanceId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      AppId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      CompanyId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsV1ScoringsConsolidatedDaily = os
  .route({
    method: 'GET',
    path: '/statistics/v1/Scorings/consolidated/daily',
    tags: ['3. For back-end (Optional)', 'Consolidated safe scoring'],
    summary: '/v1/Scorings/consolidated/daily',
    description: '/v1/Scorings/consolidated/daily',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DeviceToken: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      StartDate: z
        .string()
        .meta({ examples: ['2021-01-17T01:04:22.840Z'] })
        .exactOptional(),
      EndDate: z
        .string()
        .meta({ examples: ['2021-01-18T01:04:22.840Z'] })
        .exactOptional(),
      Tag: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      InstanceId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      AppId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      CompanyId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Errors: z.array(z.any()).exactOptional(),
      Result: z
        .array(
          z.object({
            AccelerationScore: z
              .number()
              .meta({ examples: [81.34408602150538] })
              .exactOptional(),
            AppId: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            BrakingScore: z
              .number()
              .meta({ examples: [79.12903225806451] })
              .exactOptional(),
            CompanyId: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            CorneringScore: z
              .number()
              .meta({ examples: [94.17204301075267] })
              .exactOptional(),
            DeviceToken: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            DistractedScore: z
              .number()
              .meta({ examples: [79.53763440860214] })
              .exactOptional(),
            InstanceId: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            OverallScore: z
              .number()
              .meta({ examples: [78.88172043010752] })
              .exactOptional(),
            ReportDate: z
              .string()
              .meta({ examples: ['2021-01-17T00:00:00'] })
              .exactOptional(),
            SpeedingScore: z
              .number()
              .meta({ examples: [74.20430107526882] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      Status: z
        .number()
        .meta({ examples: [200] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsV1ScoringsIndividual = os
  .route({
    method: 'GET',
    path: '/statistics/v1/Scorings/individual/',
    tags: ['2. For mobile app (Optional)', '2.4. User safe scoring (Optional)'],
    summary: 'User safe scoring - Accumulated value - v1/Scorings/individual',
    description:
      "Safe driving score API. This API is a part of Telematics API that we provide to our clients.\n\nRating description presents the universal approach, developed by our company on the basis of many years of experience; most of the input variables presented in this document could be adopted depending on the needs of the company and the focus on the specific characteristics of clients' driving style.\nSince 2019 we have moved to the 3rd Generation of the scoring model which allows distinguishing a context of events and add penalty points in accordance with a level of risk generated by an event\n\n[More details](https://docs.telematicssdk.com)",
    successDescription: 'Success',
  })
  .input(
    z.object({
      startDate: z
        .string()
        .meta({ examples: ['2021-01-01'] })
        .exactOptional(),
      endDate: z
        .string()
        .meta({ examples: ['2021-01-30'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Errors: z.array(z.any()).exactOptional(),
      Result: z
        .object({
          AccelerationScore: z
            .number()
            .meta({ examples: [79.9375] })
            .exactOptional(),
          AppId: z
            .string()
            .meta({ examples: [''] })
            .exactOptional(),
          BrakingScore: z
            .number()
            .meta({ examples: [76.375] })
            .exactOptional(),
          CompanyId: z
            .string()
            .meta({ examples: [''] })
            .exactOptional(),
          CorneringScore: z
            .number()
            .meta({ examples: [96.625] })
            .exactOptional(),
          DeviceToken: z
            .string()
            .meta({ examples: [''] })
            .exactOptional(),
          DistractedScore: z
            .number()
            .meta({ examples: [94.0625] })
            .exactOptional(),
          InstanceId: z
            .string()
            .meta({ examples: [''] })
            .exactOptional(),
          OverallScore: z
            .number()
            .meta({ examples: [84.3125] })
            .exactOptional(),
          SpeedingScore: z
            .number()
            .meta({ examples: [91.875] })
            .exactOptional(),
        })
        .exactOptional(),
      Status: z
        .number()
        .meta({ examples: [200] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsV1ScoringsIndividualDaily = os
  .route({
    method: 'GET',
    path: '/statistics/v1/Scorings/individual/daily',
    tags: ['2. For mobile app (Optional)', '2.4. User safe scoring (Optional)'],
    summary: 'User safe scoring - daily value - /v1/Scorings/individual/daily',
    description: 'User safe scoring - daily value - /v1/Scorings/individual/daily',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Tag: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      StartDate: z
        .string()
        .meta({ examples: ['2021-01-01'] })
        .exactOptional(),
      EndDate: z
        .string()
        .meta({ examples: ['2021-01-20'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Errors: z.array(z.any()).exactOptional(),
      Result: z
        .array(
          z.object({
            AccelerationScore: z
              .number()
              .meta({ examples: [53] })
              .exactOptional(),
            AppId: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            BrakingScore: z
              .number()
              .meta({ examples: [100] })
              .exactOptional(),
            CalcDate: z
              .string()
              .meta({ examples: ['2021-01-01T00:00:00'] })
              .exactOptional(),
            CompanyId: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            CorneringScore: z
              .number()
              .meta({ examples: [100] })
              .exactOptional(),
            DeviceToken: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            DistractedScore: z
              .number()
              .meta({ examples: [100] })
              .exactOptional(),
            InstanceId: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            OverallScore: z
              .number()
              .meta({ examples: [87] })
              .exactOptional(),
            SpeedingScore: z
              .number()
              .meta({ examples: [90] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      Status: z
        .number()
        .meta({ examples: [200] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsV1StatisticsConsolidated = os
  .route({
    method: 'GET',
    path: '/statistics/v1/Statistics/consolidated',
    tags: ['3. For back-end (Optional)', 'Consolidated statistics'],
    summary: '/v1/Statistics/consolidated',
    description: '/v1/Statistics/consolidated',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DeviceToken: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      StartDate: z
        .string()
        .meta({ examples: ['2021-01-18'] })
        .exactOptional(),
      EndDate: z
        .string()
        .meta({ examples: ['2021-03-18'] })
        .exactOptional(),
      Tag: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      InstanceId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      AppId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      CompanyId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsV1StatisticsConsolidatedDaily = os
  .route({
    method: 'GET',
    path: '/statistics/v1/Statistics/consolidated/daily',
    tags: ['3. For back-end (Optional)', 'Consolidated statistics'],
    summary: '/v1/Statistics/consolidated/daily',
    description: '/v1/Statistics/consolidated/daily',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DeviceToken: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      StartDate: z
        .string()
        .meta({ examples: ['2021-01-17'] })
        .exactOptional(),
      EndDate: z
        .string()
        .meta({ examples: ['2021-01-18'] })
        .exactOptional(),
      Tag: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      InstanceId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      AppId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      CompanyId: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsV1StatisticsIndividual = os
  .route({
    method: 'GET',
    path: '/statistics/v1/Statistics/individual/',
    tags: ['2. For mobile app (Optional)', '2.1. User statistics (Optional)'],
    summary: 'User statistics - Accumulated value - /v1/Statistics/individual',
    description: 'User statistics - Accumulated value - /v1/Statistics/individual',
    successDescription: 'Success',
  })
  .input(
    z.object({
      startDate: z
        .string()
        .meta({ examples: ['2021-01-01'] })
        .exactOptional(),
      endDate: z
        .string()
        .meta({ examples: ['2021-01-30'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Errors: z.array(z.any()).exactOptional(),
      Result: z
        .object({
          AccelerationCount: z
            .number()
            .meta({ examples: [9] })
            .exactOptional(),
          AppId: z
            .string()
            .meta({ examples: [''] })
            .exactOptional(),
          AverageSpeedKmh: z
            .number()
            .meta({ examples: [49.581539514805385] })
            .exactOptional(),
          AverageSpeedMileh: z
            .number()
            .meta({ examples: [30.80996865450006] })
            .exactOptional(),
          BreakingCount: z
            .number()
            .meta({ examples: [10] })
            .exactOptional(),
          CompanyId: z
            .string()
            .meta({ examples: [''] })
            .exactOptional(),
          CorneringCount: z
            .number()
            .meta({ examples: [4] })
            .exactOptional(),
          DayDrivingTime: z
            .number()
            .meta({ examples: [189.4333329200745] })
            .exactOptional(),
          DeviceToken: z
            .string()
            .meta({ examples: [''] })
            .exactOptional(),
          DriverTripsCount: z
            .number()
            .meta({ examples: [8] })
            .exactOptional(),
          DrivingTime: z
            .number()
            .meta({ examples: [302.45000000000005] })
            .exactOptional(),
          InstanceId: z
            .string()
            .meta({ examples: [''] })
            .exactOptional(),
          MaxSpeedKmh: z
            .number()
            .meta({ examples: [184.2121734619141] })
            .exactOptional(),
          MaxSpeedMileh: z
            .number()
            .meta({ examples: [114.4694445892334] })
            .exactOptional(),
          MileageKm: z
            .number()
            .meta({ examples: [252.6] })
            .exactOptional(),
          MileageMile: z
            .number()
            .meta({ examples: [156.96563999999998] })
            .exactOptional(),
          NightDrivingTime: z
            .number()
            .meta({ examples: [0] })
            .exactOptional(),
          OtherTripsCount: z
            .number()
            .meta({ examples: [0] })
            .exactOptional(),
          PhoneUsageDistanceKm: z
            .number()
            .meta({ examples: [6.418] })
            .exactOptional(),
          PhoneUsageDistanceMile: z
            .number()
            .meta({ examples: [3.9881452] })
            .exactOptional(),
          PhoneUsageDurationMin: z
            .number()
            .meta({ examples: [6.566666666666666] })
            .exactOptional(),
          PhoneUsageOverSpeedDistanceKm: z
            .number()
            .meta({ examples: [0.268] })
            .exactOptional(),
          PhoneUsageOverSpeedDistanceMile: z
            .number()
            .meta({ examples: [0.1665352] })
            .exactOptional(),
          PhoneUsageOverSpeedDurationMin: z
            .number()
            .meta({ examples: [0.18333333333333332] })
            .exactOptional(),
          RushHoursDrivingTime: z
            .number()
            .meta({ examples: [115.13333320617676] })
            .exactOptional(),
          TotalSpeedingKm: z
            .number()
            .meta({ examples: [68.81] })
            .exactOptional(),
          TotalSpeedingMile: z
            .number()
            .meta({ examples: [42.758534] })
            .exactOptional(),
          TripsCount: z
            .number()
            .meta({ examples: [8] })
            .exactOptional(),
        })
        .exactOptional(),
      Status: z
        .number()
        .meta({ examples: [200] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsV1StatisticsIndividualDaily = os
  .route({
    method: 'GET',
    path: '/statistics/v1/Statistics/individual/daily/',
    tags: ['2. For mobile app (Optional)', '2.1. User statistics (Optional)'],
    summary: 'User statistice - Daily value - v1/Statistics/individual/daily',
    description: 'User statistice - Daily value - v1/Statistics/individual/daily',
    successDescription: 'Success',
  })
  .input(
    z.object({
      startDate: z
        .string()
        .meta({ examples: ['2021-03-30'] })
        .exactOptional(),
      endDate: z
        .string()
        .meta({ examples: ['2021-03-30'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Errors: z.array(z.any()).exactOptional(),
      Result: z
        .array(
          z.object({
            AccelerationCount: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            AppId: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            AverageSpeedKmh: z
              .number()
              .meta({ examples: [31.62167150248652] })
              .exactOptional(),
            AverageSpeedMileh: z
              .number()
              .meta({ examples: [19.649706671645124] })
              .exactOptional(),
            BreakingCount: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            CompanyId: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            CorneringCount: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            DayDrivingTime: z
              .number()
              .meta({ examples: [2.1500000953674316] })
              .exactOptional(),
            DeviceToken: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            DriverTripsCount: z
              .number()
              .meta({ examples: [1] })
              .exactOptional(),
            DrivingTime: z
              .number()
              .meta({ examples: [2.1333333333333333] })
              .exactOptional(),
            InstanceId: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            MaxSpeedKmh: z
              .number()
              .meta({ examples: [52.30799865722656] })
              .exactOptional(),
            MaxSpeedMileh: z
              .number()
              .meta({ examples: [32.504190365600586] })
              .exactOptional(),
            MileageKm: z
              .number()
              .meta({ examples: [1.079] })
              .exactOptional(),
            MileageMile: z
              .number()
              .meta({ examples: [0.6704905999999999] })
              .exactOptional(),
            NightDrivingTime: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            OtherTripsCount: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            PhoneUsageDistanceKm: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            PhoneUsageDistanceMile: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            PhoneUsageDurationMin: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            PhoneUsageOverSpeedDistanceKm: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            PhoneUsageOverSpeedDistanceMile: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            PhoneUsageOverSpeedDurationMin: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            ReportDate: z
              .string()
              .meta({ examples: ['2021-01-13T00:00:00'] })
              .exactOptional(),
            RushHoursDrivingTime: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            TotalSpeedingKm: z
              .number()
              .meta({ examples: [0.138] })
              .exactOptional(),
            TotalSpeedingMile: z
              .number()
              .meta({ examples: [0.0857532] })
              .exactOptional(),
            TripsCount: z
              .number()
              .meta({ examples: [1] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      Status: z
        .number()
        .meta({ examples: [200] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
