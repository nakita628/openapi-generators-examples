import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const mobilesdkRouter = t.router({
  getMobilesdkStageTrackGetTrackV1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Result: Schema.optionalKey(
            Schema.Struct({
              Code: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
              Track: Schema.optionalKey(
                Schema.Struct({
                  AccelerationCount: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                  ),
                  AddressEnd: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['<street>, <city>, <Country>'] }),
                  ),
                  AddressFinishParts: Schema.optionalKey(
                    Schema.Struct({
                      City: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      CountryCode: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      District: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      House: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      PostalCode: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      Street: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                    }),
                  ),
                  AddressStart: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['<street>, <city>, <Country>'] }),
                  ),
                  AddressStartParts: Schema.optionalKey(
                    Schema.Struct({
                      City: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      CountryCode: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      District: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      House: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      PostalCode: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                      Street: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [''] }),
                      ),
                    }),
                  ),
                  BeaconId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
                  CityFinish: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Podgorica'] }),
                  ),
                  CityStart: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Podgorica'] }),
                  ),
                  DecelerationCount: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                  ),
                  Distance: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [2.215] }),
                  ),
                  DrivingTips: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'Why you have rating 40 on this trip:\r\n- Rapid Acceleration - 2.73 m/ss, time 13:37:07, speed 43 km/h\r\n- Harsh Braking - -3.76 m/ss, time 13:39:48, speed 54 km/h',
                      ],
                    }),
                  ),
                  Duration: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [5.9] }),
                  ),
                  EcoScore: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [91] }),
                  ),
                  EcoScoreBrakes: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                  ),
                  EcoScoreDepreciation: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                  ),
                  EcoScoreFuel: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [86] }),
                  ),
                  EcoScoreTyres: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                  ),
                  EndDate: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2021-02-27T13:42:48+01:00'] }),
                  ),
                  HighOverSpeedMileage: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                  ),
                  MidOverSpeedMileage: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                  ),
                  OriginChanged: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                  ),
                  PhoneUsage: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                  ),
                  Points: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        AlertType: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: [''] }),
                        ),
                        AlertValue: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                        ),
                        Cornering: Schema.optionalKey(
                          Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                        ),
                        Course: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [64.7411117553711] }),
                        ),
                        Height: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [47042] }),
                        ),
                        Id: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [5562646835] }),
                        ),
                        Lateral: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                        ),
                        Latitude: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [42.42971] }),
                        ),
                        Longitude: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [19.26057] }),
                        ),
                        MidSpeed: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [1.8899999856948853] }),
                        ),
                        Number: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [23] }),
                        ),
                        PhoneUsage: Schema.optionalKey(
                          Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                        ),
                        PointDate: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2021-02-27T13:36:53+01:00'],
                          }),
                        ),
                        Speed: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [6.803999900817871] }),
                        ),
                        SpeedLimit: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [50] }),
                        ),
                        SpeedType: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['norm'] }),
                        ),
                        TotalMeters: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [70.55370791973205] }),
                        ),
                        Yaw: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [-3.707047985186452] }),
                        ),
                      }),
                    ),
                  ),
                  Rating: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
                  Rating100: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [56] }),
                  ),
                  RatingAcceleration: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                  ),
                  RatingAcceleration100: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [40] }),
                  ),
                  RatingBraking: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                  ),
                  RatingBraking100: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [40] }),
                  ),
                  RatingCornering: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                  ),
                  RatingCornering100: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                  ),
                  RatingPhoneDistraction100: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                  ),
                  RatingPhoneUsage: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                  ),
                  RatingSpeeding: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                  ),
                  RatingSpeeding100: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                  ),
                  RatingTimeOfDay: Schema.optionalKey(
                    Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                  ),
                  ShareType: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['NotShared'] }),
                  ),
                  StartDate: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2021-02-27T13:36:54+01:00'] }),
                  ),
                  Status: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Active'] }),
                  ),
                  TrackOriginCode: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['OriginalDriver'] }),
                  ),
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
