import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const mobilesdkRouter = t.router({
  getMobilesdkStageTrackGetTrackV1: t.procedure
    .input(v.partial(v.object({ trackToken: v.pipe(v.string(), v.metadata({ examples: [''] })) })))
    .output(
      v.partial(
        v.object({
          Result: v.partial(
            v.object({
              Code: v.pipe(v.number(), v.metadata({ examples: [200] })),
              Track: v.partial(
                v.object({
                  AccelerationCount: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  AddressEnd: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['<street>, <city>, <Country>'] }),
                  ),
                  AddressFinishParts: v.partial(
                    v.object({
                      City: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      CountryCode: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      District: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      House: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      PostalCode: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      Street: v.pipe(v.string(), v.metadata({ examples: [''] })),
                    }),
                  ),
                  AddressStart: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['<street>, <city>, <Country>'] }),
                  ),
                  AddressStartParts: v.partial(
                    v.object({
                      City: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      CountryCode: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      District: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      House: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      PostalCode: v.pipe(v.string(), v.metadata({ examples: [''] })),
                      Street: v.pipe(v.string(), v.metadata({ examples: [''] })),
                    }),
                  ),
                  BeaconId: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  CityFinish: v.pipe(v.string(), v.metadata({ examples: ['Podgorica'] })),
                  CityStart: v.pipe(v.string(), v.metadata({ examples: ['Podgorica'] })),
                  DecelerationCount: v.pipe(v.number(), v.metadata({ examples: [1] })),
                  Distance: v.pipe(v.number(), v.metadata({ examples: [2.215] })),
                  DrivingTips: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'Why you have rating 40 on this trip:\r\n- Rapid Acceleration - 2.73 m/ss, time 13:37:07, speed 43 km/h\r\n- Harsh Braking - -3.76 m/ss, time 13:39:48, speed 54 km/h',
                      ],
                    }),
                  ),
                  Duration: v.pipe(v.number(), v.metadata({ examples: [5.9] })),
                  EcoScore: v.pipe(v.number(), v.metadata({ examples: [91] })),
                  EcoScoreBrakes: v.pipe(v.number(), v.metadata({ examples: [100] })),
                  EcoScoreDepreciation: v.pipe(v.number(), v.metadata({ examples: [100] })),
                  EcoScoreFuel: v.pipe(v.number(), v.metadata({ examples: [86] })),
                  EcoScoreTyres: v.pipe(v.number(), v.metadata({ examples: [100] })),
                  EndDate: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2021-02-27T13:42:48+01:00'] }),
                  ),
                  HighOverSpeedMileage: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  MidOverSpeedMileage: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  OriginChanged: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  PhoneUsage: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  Points: v.array(
                    v.partial(
                      v.object({
                        AlertType: v.pipe(v.string(), v.metadata({ examples: [''] })),
                        AlertValue: v.pipe(v.number(), v.metadata({ examples: [0] })),
                        Cornering: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                        Course: v.pipe(v.number(), v.metadata({ examples: [64.7411117553711] })),
                        Height: v.pipe(v.number(), v.metadata({ examples: [47042] })),
                        Id: v.pipe(v.number(), v.metadata({ examples: [5562646835] })),
                        Lateral: v.pipe(v.number(), v.metadata({ examples: [0] })),
                        Latitude: v.pipe(v.number(), v.metadata({ examples: [42.42971] })),
                        Longitude: v.pipe(v.number(), v.metadata({ examples: [19.26057] })),
                        MidSpeed: v.pipe(
                          v.number(),
                          v.metadata({ examples: [1.8899999856948853] }),
                        ),
                        Number: v.pipe(v.number(), v.metadata({ examples: [23] })),
                        PhoneUsage: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                        PointDate: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['2021-02-27T13:36:53+01:00'] }),
                        ),
                        Speed: v.pipe(v.number(), v.metadata({ examples: [6.803999900817871] })),
                        SpeedLimit: v.pipe(v.number(), v.metadata({ examples: [50] })),
                        SpeedType: v.pipe(v.string(), v.metadata({ examples: ['norm'] })),
                        TotalMeters: v.pipe(
                          v.number(),
                          v.metadata({ examples: [70.55370791973205] }),
                        ),
                        Yaw: v.pipe(v.number(), v.metadata({ examples: [-3.707047985186452] })),
                      }),
                    ),
                  ),
                  Rating: v.pipe(v.number(), v.metadata({ examples: [2] })),
                  Rating100: v.pipe(v.number(), v.metadata({ examples: [56] })),
                  RatingAcceleration: v.pipe(v.number(), v.metadata({ examples: [1] })),
                  RatingAcceleration100: v.pipe(v.number(), v.metadata({ examples: [40] })),
                  RatingBraking: v.pipe(v.number(), v.metadata({ examples: [1] })),
                  RatingBraking100: v.pipe(v.number(), v.metadata({ examples: [40] })),
                  RatingCornering: v.pipe(v.number(), v.metadata({ examples: [5] })),
                  RatingCornering100: v.pipe(v.number(), v.metadata({ examples: [100] })),
                  RatingPhoneDistraction100: v.pipe(v.number(), v.metadata({ examples: [100] })),
                  RatingPhoneUsage: v.pipe(v.number(), v.metadata({ examples: [5] })),
                  RatingSpeeding: v.pipe(v.number(), v.metadata({ examples: [5] })),
                  RatingSpeeding100: v.pipe(v.number(), v.metadata({ examples: [100] })),
                  RatingTimeOfDay: v.pipe(v.number(), v.metadata({ examples: [5] })),
                  ShareType: v.pipe(v.string(), v.metadata({ examples: ['NotShared'] })),
                  StartDate: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2021-02-27T13:36:54+01:00'] }),
                  ),
                  Status: v.pipe(v.string(), v.metadata({ examples: ['Active'] })),
                  TrackOriginCode: v.pipe(v.string(), v.metadata({ examples: ['OriginalDriver'] })),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
