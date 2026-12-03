import { os } from '@orpc/server'
import * as z from 'zod'

export const getTransitionsV2DevicesTrackingId = os
  .route({
    method: 'GET',
    path: '/transitions/v2/devices/{trackingId}',
    tags: ['Transitions'],
    summary: 'Gets transitions for a device',
    description:
      'Gets all transitions that were recorded within a specific time range.\nDefine the range with `before` and `after` parameters.\nThe returned transitions are listed in descending order based on their timestamps.\n\nNote:\n---\nBy default, the `after` parameter value is 0, and the `before` parameter is set to the current\nsystem time. \nAlways make sure to specify `before` and `after` parameters explicitly, as otherwise it may \ntake a very long time for an API call to complete.\n\nThe `count` and `pageToken` parameters are used for pagination.\n',
    deprecated: true,
    successDescription:
      'Successful\n\nThe response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
  })
  .input(
    z.object({
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      appId: z.string().min(8).exactOptional(),
      before: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      after: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        z.object({
          count: z
            .int()
            .min(0)
            .max(100)
            .default(100)
            .meta({ description: 'The number of items in the response.' })
            .exactOptional(),
          pageToken: z
            .string()
            .meta({
              description: 'A token that can be used to retrieve the next page of the response.',
            })
            .exactOptional(),
        }),
        z.object({
          data: z
            .array(
              z
                .strictObject({
                  geofence: z
                    .xor([
                      z.object({
                        definition: z
                          .object({
                            center: z
                              .object({
                                lat: z
                                  .number()
                                  .min(-90)
                                  .max(90)
                                  .meta({
                                    description:
                                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  }),
                                lng: z
                                  .number()
                                  .min(-180)
                                  .max(180)
                                  .meta({
                                    description:
                                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  }),
                              })
                              .meta({
                                description: 'The coordinates of the center point of the circle.',
                              }),
                            floor: z
                              .object({
                                id: z
                                  .string()
                                  .min(1)
                                  .max(100)
                                  .meta({ description: 'The building ID' }),
                                level: z
                                  .number()
                                  .min(-999)
                                  .max(999)
                                  .meta({
                                    description: 'The floor of the geofence in integer format',
                                  })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .min(1)
                                  .max(255)
                                  .meta({ description: 'The building name' }),
                              })
                              .meta({ description: 'The building associated with the geofence' })
                              .exactOptional(),
                            radius: z
                              .number()
                              .min(0)
                              .meta({ description: 'The radius of the circle in meters.' }),
                          })
                          .meta({
                            description: 'An object that defines the area of a circular geofence',
                          }),
                        description: z
                          .string()
                          .max(1000)
                          .meta({
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .max(50)
                          .meta({ description: 'A human-readable name of the geofence.' })
                          .exactOptional(),
                        type: z.literal('circle').meta({ description: 'The geofence type.' }),
                      }),
                      z.object({
                        definition: z
                          .object({
                            floor: z
                              .object({
                                id: z
                                  .string()
                                  .min(1)
                                  .max(100)
                                  .meta({ description: 'The building ID' }),
                                level: z
                                  .number()
                                  .min(-999)
                                  .max(999)
                                  .meta({
                                    description: 'The floor of the geofence in integer format',
                                  })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .min(1)
                                  .max(255)
                                  .meta({ description: 'The building name' }),
                              })
                              .meta({ description: 'The building associated with the geofence' })
                              .exactOptional(),
                            points: z
                              .array(
                                z.object({
                                  lat: z
                                    .number()
                                    .min(-90)
                                    .max(90)
                                    .meta({
                                      description:
                                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                    }),
                                  lng: z
                                    .number()
                                    .min(-180)
                                    .max(180)
                                    .meta({
                                      description:
                                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                    }),
                                }),
                              )
                              .min(3)
                              .max(10)
                              .meta({
                                description:
                                  'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                              }),
                          })
                          .meta({
                            description: 'An object that defines the area of a polygonal geofence.',
                          }),
                        description: z
                          .string()
                          .max(1000)
                          .meta({
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .max(50)
                          .meta({ description: 'A human-readable name of the geofence.' })
                          .exactOptional(),
                        type: z.literal('polygon').meta({ description: 'The geofence type.' }),
                      }),
                      z.object({
                        definition: z
                          .object({
                            floor: z
                              .object({
                                id: z
                                  .string()
                                  .min(1)
                                  .max(100)
                                  .meta({ description: 'The building ID' }),
                                level: z
                                  .number()
                                  .min(-999)
                                  .max(999)
                                  .meta({
                                    description: 'The floor of the geofence in integer format',
                                  })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .min(1)
                                  .max(255)
                                  .meta({ description: 'The building name' }),
                              })
                              .meta({ description: 'The building associated with the geofence' })
                              .exactOptional(),
                            location: z
                              .object({
                                address: z
                                  .string()
                                  .min(1)
                                  .max(255)
                                  .meta({ description: 'Address' })
                                  .exactOptional(),
                                country: z
                                  .string()
                                  .min(1)
                                  .max(255)
                                  .meta({ description: 'Country' })
                                  .exactOptional(),
                                position: z
                                  .object({
                                    lat: z
                                      .number()
                                      .min(-90)
                                      .max(90)
                                      .meta({
                                        description:
                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                      }),
                                    lng: z
                                      .number()
                                      .min(-180)
                                      .max(180)
                                      .meta({
                                        description:
                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                      }),
                                  })
                                  .meta({ description: 'Coordinates for visualization purposes' })
                                  .exactOptional(),
                                room: z
                                  .string()
                                  .min(1)
                                  .max(100)
                                  .meta({ description: 'The room ID' })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Details of the geofence location' })
                              .exactOptional(),
                          })
                          .meta({
                            description: 'An object that defines the area of a POI geofence.',
                          })
                          .exactOptional(),
                        description: z
                          .string()
                          .max(1000)
                          .meta({
                            description:
                              'A description of the area that the geofence encloses and the purpose of the geofence.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .max(50)
                          .meta({ description: 'A human-readable name of the geofence.' })
                          .exactOptional(),
                        type: z.literal('poi').meta({ description: 'The geofence type.' }),
                      }),
                    ])
                    .exactOptional(),
                  geofenceId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                  inOut: z.enum(['PING_OUTSIDE_FENCE', 'PING_IN_FENCE']),
                  notificationStatus: z.enum(['SENT', 'NOT_SENT']),
                  timestamp: z
                    .int()
                    .min(2)
                    .max(4102448400000)
                    .meta({
                      description: 'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                    }),
                  trackingId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    }),
                })
                .meta({
                  description:
                    '| Transition Type          | Meaning                                  |\n| ------------------------ | ---------------------------------------- |\n| PING_OUTSIDE_FENCE       | The device has transitioned outside the geofence. |\n| PING_IN_FENCE            | The device has transitioned inside the geofence. |\n',
                  examples: [
                    {
                      geofence:
                        '{ "name": "Berlin Office", "type": "circle", "definition": { "center": { "lat": 52.5308398, "lng": 13.38490035}, "radius": 100 }, "description": "An area in berlin" }',
                      geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                      inOut: 'PING_IN_FENCE',
                      notificationStatus: 'NOT_SENT',
                      timestamp: 1499258057036,
                      trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
                    },
                  ],
                }),
            )
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The response body contains an array of transitions, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no transitions are found, an object with an empty data array is\nreturned.\n\nTransitions are sorted in descending order based on their timestamps.\n',
        examples: [
          {
            count: 2,
            data: [
              {
                geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                inOut: 'PING_OUTSIDE_FENCE',
                notificationStatus: 'SENT',
                timestamp: 1499258184142,
                trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
              },
              {
                geofenceId: 'e2f651ee-f196-4fa3-bf88-894dc131dea3',
                inOut: 'PING_IN_FENCE',
                notificationStatus: 'NOT_SENT',
                timestamp: 1499258057035,
                trackingId: 'HERE-871eb4c9-76f6-4e9d-bed7-fa114f793e83',
              },
            ],
            pageToken: '1234abcd',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransitionsV2Health = os
  .route({
    method: 'GET',
    path: '/transitions/v2/health',
    tags: ['Transitions'],
    summary: 'Gets service health',
    deprecated: true,
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransitionsV2Version = os
  .route({
    method: 'GET',
    path: '/transitions/v2/version',
    tags: ['Transitions'],
    summary: 'Gets service version',
    deprecated: true,
    successDescription: 'Success\n',
  })
  .output(
    z
      .any()
      .meta({
        description:
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
