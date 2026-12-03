import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const mobilesdkRouter = t.router({
  getMobilesdkStageTrackGetTrackV1: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
