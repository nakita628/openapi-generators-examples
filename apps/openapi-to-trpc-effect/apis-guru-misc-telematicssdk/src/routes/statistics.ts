import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const statisticsRouter = t.router({
  getStatisticsV1ScoringsConsolidated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-17T01:04:22.840Z'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18T01:04:22.840Z'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1ScoringsConsolidatedDaily: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-17T01:04:22.840Z'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18T01:04:22.840Z'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Errors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          Result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                AccelerationScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [81.34408602150538] }),
                ),
                AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                BrakingScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [79.12903225806451] }),
                ),
                CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                CorneringScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [94.17204301075267] }),
                ),
                DeviceToken: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [''] }),
                ),
                DistractedScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [79.53763440860214] }),
                ),
                InstanceId: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [''] }),
                ),
                OverallScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [78.88172043010752] }),
                ),
                ReportDate: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2021-01-17T00:00:00'] }),
                ),
                SpeedingScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [74.20430107526882] }),
                ),
              }),
            ),
          ),
          Status: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1ScoringsIndividual: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-30'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Errors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          Result: Schema.optionalKey(
            Schema.Struct({
              AccelerationScore: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [79.9375] }),
              ),
              AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              BrakingScore: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [76.375] }),
              ),
              CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              CorneringScore: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [96.625] }),
              ),
              DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              DistractedScore: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [94.0625] }),
              ),
              InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              OverallScore: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [84.3125] }),
              ),
              SpeedingScore: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [91.875] }),
              ),
            }),
          ),
          Status: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1ScoringsIndividualDaily: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-20'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Errors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          Result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                AccelerationScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [53] }),
                ),
                AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                BrakingScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                ),
                CalcDate: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01T00:00:00'] }),
                ),
                CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                CorneringScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                ),
                DeviceToken: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [''] }),
                ),
                DistractedScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                ),
                InstanceId: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [''] }),
                ),
                OverallScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [87] }),
                ),
                SpeedingScore: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [90] }),
                ),
              }),
            ),
          ),
          Status: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1StatisticsConsolidated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-03-18'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1StatisticsConsolidatedDaily: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-17'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1StatisticsIndividual: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-30'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Errors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          Result: Schema.optionalKey(
            Schema.Struct({
              AccelerationCount: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [9] }),
              ),
              AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              AverageSpeedKmh: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [49.581539514805385] }),
              ),
              AverageSpeedMileh: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [30.80996865450006] }),
              ),
              BreakingCount: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [10] }),
              ),
              CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              CorneringCount: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [4] }),
              ),
              DayDrivingTime: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [189.4333329200745] }),
              ),
              DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              DriverTripsCount: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [8] }),
              ),
              DrivingTime: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [302.45000000000005] }),
              ),
              InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              MaxSpeedKmh: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [184.2121734619141] }),
              ),
              MaxSpeedMileh: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [114.4694445892334] }),
              ),
              MileageKm: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [252.6] }),
              ),
              MileageMile: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [156.96563999999998] }),
              ),
              NightDrivingTime: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [0] }),
              ),
              OtherTripsCount: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [0] }),
              ),
              PhoneUsageDistanceKm: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [6.418] }),
              ),
              PhoneUsageDistanceMile: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [3.9881452] }),
              ),
              PhoneUsageDurationMin: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [6.566666666666666] }),
              ),
              PhoneUsageOverSpeedDistanceKm: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [0.268] }),
              ),
              PhoneUsageOverSpeedDistanceMile: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [0.1665352] }),
              ),
              PhoneUsageOverSpeedDurationMin: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [0.18333333333333332] }),
              ),
              RushHoursDrivingTime: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [115.13333320617676] }),
              ),
              TotalSpeedingKm: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [68.81] }),
              ),
              TotalSpeedingMile: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [42.758534] }),
              ),
              TripsCount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [8] })),
            }),
          ),
          Status: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1StatisticsIndividualDaily: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-03-30'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-03-30'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Errors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          Result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                AccelerationCount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                AverageSpeedKmh: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [31.62167150248652] }),
                ),
                AverageSpeedMileh: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [19.649706671645124] }),
                ),
                BreakingCount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                CorneringCount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                DayDrivingTime: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [2.1500000953674316] }),
                ),
                DeviceToken: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [''] }),
                ),
                DriverTripsCount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                ),
                DrivingTime: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [2.1333333333333333] }),
                ),
                InstanceId: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [''] }),
                ),
                MaxSpeedKmh: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [52.30799865722656] }),
                ),
                MaxSpeedMileh: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [32.504190365600586] }),
                ),
                MileageKm: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [1.079] }),
                ),
                MileageMile: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0.6704905999999999] }),
                ),
                NightDrivingTime: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                OtherTripsCount: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                PhoneUsageDistanceKm: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                PhoneUsageDistanceMile: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                PhoneUsageDurationMin: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                PhoneUsageOverSpeedDistanceKm: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                PhoneUsageOverSpeedDistanceMile: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                PhoneUsageOverSpeedDurationMin: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                ReportDate: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2021-01-13T00:00:00'] }),
                ),
                RushHoursDrivingTime: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                ),
                TotalSpeedingKm: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0.138] }),
                ),
                TotalSpeedingMile: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [0.0857532] }),
                ),
                TripsCount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
              }),
            ),
          ),
          Status: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
          Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
