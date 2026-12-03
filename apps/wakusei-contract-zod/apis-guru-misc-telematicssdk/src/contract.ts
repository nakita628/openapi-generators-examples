import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getMobilesdkStageTrackGetTrackV1: oc
    .route({
      method: 'GET',
      path: '/mobilesdk/stage/track/get_track/v1',
      tags: ['2. For mobile app (Optional)', '2.2. User trips (Optional)'],
      summary: 'Trips - trip details',
      description: 'Trips - trip details',
      successDescription: 'Success',
    })
    .input(
      z.object({
        trackToken: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Result: z
          .object({
            Code: z
              .number()
              .meta({ examples: [200] })
              .exactOptional(),
            Track: z
              .object({
                AccelerationCount: z
                  .number()
                  .meta({ examples: [0] })
                  .exactOptional(),
                AddressEnd: z
                  .string()
                  .meta({ examples: ['<street>, <city>, <Country>'] })
                  .exactOptional(),
                AddressFinishParts: z
                  .object({
                    City: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    CountryCode: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    District: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    House: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    PostalCode: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    Street: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                AddressStart: z
                  .string()
                  .meta({ examples: ['<street>, <city>, <Country>'] })
                  .exactOptional(),
                AddressStartParts: z
                  .object({
                    City: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    CountryCode: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    District: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    House: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    PostalCode: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                    Street: z
                      .string()
                      .meta({ examples: [''] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                BeaconId: z
                  .number()
                  .meta({ examples: [0] })
                  .exactOptional(),
                CityFinish: z
                  .string()
                  .meta({ examples: ['Podgorica'] })
                  .exactOptional(),
                CityStart: z
                  .string()
                  .meta({ examples: ['Podgorica'] })
                  .exactOptional(),
                DecelerationCount: z
                  .number()
                  .meta({ examples: [1] })
                  .exactOptional(),
                Distance: z
                  .number()
                  .meta({ examples: [2.215] })
                  .exactOptional(),
                DrivingTips: z
                  .string()
                  .meta({
                    examples: [
                      'Why you have rating 40 on this trip:\r\n- Rapid Acceleration - 2.73 m/ss, time 13:37:07, speed 43 km/h\r\n- Harsh Braking - -3.76 m/ss, time 13:39:48, speed 54 km/h',
                    ],
                  })
                  .exactOptional(),
                Duration: z
                  .number()
                  .meta({ examples: [5.9] })
                  .exactOptional(),
                EcoScore: z
                  .number()
                  .meta({ examples: [91] })
                  .exactOptional(),
                EcoScoreBrakes: z
                  .number()
                  .meta({ examples: [100] })
                  .exactOptional(),
                EcoScoreDepreciation: z
                  .number()
                  .meta({ examples: [100] })
                  .exactOptional(),
                EcoScoreFuel: z
                  .number()
                  .meta({ examples: [86] })
                  .exactOptional(),
                EcoScoreTyres: z
                  .number()
                  .meta({ examples: [100] })
                  .exactOptional(),
                EndDate: z
                  .string()
                  .meta({ examples: ['2021-02-27T13:42:48+01:00'] })
                  .exactOptional(),
                HighOverSpeedMileage: z
                  .number()
                  .meta({ examples: [0] })
                  .exactOptional(),
                MidOverSpeedMileage: z
                  .number()
                  .meta({ examples: [0] })
                  .exactOptional(),
                OriginChanged: z
                  .boolean()
                  .meta({ examples: [false] })
                  .exactOptional(),
                PhoneUsage: z
                  .number()
                  .meta({ examples: [0] })
                  .exactOptional(),
                Points: z
                  .array(
                    z.object({
                      AlertType: z
                        .string()
                        .meta({ examples: [''] })
                        .exactOptional(),
                      AlertValue: z
                        .number()
                        .meta({ examples: [0] })
                        .exactOptional(),
                      Cornering: z
                        .boolean()
                        .meta({ examples: [false] })
                        .exactOptional(),
                      Course: z
                        .number()
                        .meta({ examples: [64.7411117553711] })
                        .exactOptional(),
                      Height: z
                        .number()
                        .meta({ examples: [47042] })
                        .exactOptional(),
                      Id: z
                        .number()
                        .meta({ examples: [5562646835] })
                        .exactOptional(),
                      Lateral: z
                        .number()
                        .meta({ examples: [0] })
                        .exactOptional(),
                      Latitude: z
                        .number()
                        .meta({ examples: [42.42971] })
                        .exactOptional(),
                      Longitude: z
                        .number()
                        .meta({ examples: [19.26057] })
                        .exactOptional(),
                      MidSpeed: z
                        .number()
                        .meta({ examples: [1.8899999856948853] })
                        .exactOptional(),
                      Number: z
                        .number()
                        .meta({ examples: [23] })
                        .exactOptional(),
                      PhoneUsage: z
                        .boolean()
                        .meta({ examples: [false] })
                        .exactOptional(),
                      PointDate: z
                        .string()
                        .meta({ examples: ['2021-02-27T13:36:53+01:00'] })
                        .exactOptional(),
                      Speed: z
                        .number()
                        .meta({ examples: [6.803999900817871] })
                        .exactOptional(),
                      SpeedLimit: z
                        .number()
                        .meta({ examples: [50] })
                        .exactOptional(),
                      SpeedType: z
                        .string()
                        .meta({ examples: ['norm'] })
                        .exactOptional(),
                      TotalMeters: z
                        .number()
                        .meta({ examples: [70.55370791973205] })
                        .exactOptional(),
                      Yaw: z
                        .number()
                        .meta({ examples: [-3.707047985186452] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                Rating: z
                  .number()
                  .meta({ examples: [2] })
                  .exactOptional(),
                Rating100: z
                  .number()
                  .meta({ examples: [56] })
                  .exactOptional(),
                RatingAcceleration: z
                  .number()
                  .meta({ examples: [1] })
                  .exactOptional(),
                RatingAcceleration100: z
                  .number()
                  .meta({ examples: [40] })
                  .exactOptional(),
                RatingBraking: z
                  .number()
                  .meta({ examples: [1] })
                  .exactOptional(),
                RatingBraking100: z
                  .number()
                  .meta({ examples: [40] })
                  .exactOptional(),
                RatingCornering: z
                  .number()
                  .meta({ examples: [5] })
                  .exactOptional(),
                RatingCornering100: z
                  .number()
                  .meta({ examples: [100] })
                  .exactOptional(),
                RatingPhoneDistraction100: z
                  .number()
                  .meta({ examples: [100] })
                  .exactOptional(),
                RatingPhoneUsage: z
                  .number()
                  .meta({ examples: [5] })
                  .exactOptional(),
                RatingSpeeding: z
                  .number()
                  .meta({ examples: [5] })
                  .exactOptional(),
                RatingSpeeding100: z
                  .number()
                  .meta({ examples: [100] })
                  .exactOptional(),
                RatingTimeOfDay: z
                  .number()
                  .meta({ examples: [5] })
                  .exactOptional(),
                ShareType: z
                  .string()
                  .meta({ examples: ['NotShared'] })
                  .exactOptional(),
                StartDate: z
                  .string()
                  .meta({ examples: ['2021-02-27T13:36:54+01:00'] })
                  .exactOptional(),
                Status: z
                  .string()
                  .meta({ examples: ['Active'] })
                  .exactOptional(),
                TrackOriginCode: z
                  .string()
                  .meta({ examples: ['OriginalDriver'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getStatisticsV1ScoringsConsolidated: oc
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
    ),
  getStatisticsV1ScoringsConsolidatedDaily: oc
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
    ),
  getStatisticsV1ScoringsIndividual: oc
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
    ),
  getStatisticsV1ScoringsIndividualDaily: oc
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
    ),
  getStatisticsV1StatisticsConsolidated: oc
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
    ),
  getStatisticsV1StatisticsConsolidatedDaily: oc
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
    ),
  getStatisticsV1StatisticsIndividual: oc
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
    ),
  getStatisticsV1StatisticsIndividualDaily: oc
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
    ),
}
