import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const geofencesRouter = t.router({
  getGeofencesV2: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        floor: z
          .union([
            z.object({
              id: z
                .string()
                .min(1)
                .max(100)
                .meta({ description: 'ID of the venue, which is associated with the geofence' })
                .exactOptional(),
            }),
            z
              .literal('null')
              .meta({
                description:
                  'Null option can be used to query for geofences without a floor property',
              }),
          ])
          .exactOptional(),
        type: z.array(z.enum(['circle', 'polygon', 'poi'])).exactOptional(),
        bbox: z
          .array(
            z
              .number()
              .min(-180)
              .max(180)
              .meta({ description: 'Latitude and longitude of Northwest and Southeast corners.' }),
          )
          .length(4)
          .exactOptional(),
        fields: z.array(z.string()).exactOptional(),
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
                z.object({
                  geofence: z.xor([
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
                        .meta({ description: 'An object that defines the area of a POI geofence.' })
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
                      trainingStatus: z.object({
                        metadata: z
                          .object({
                            coordinate: z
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
                              .meta({ description: 'Training data position' })
                              .exactOptional(),
                            timestamp: z
                              .int()
                              .min(2)
                              .max(4102448400000)
                              .meta({ description: 'Training data timestamp' })
                              .exactOptional(),
                            trackingId: z
                              .string()
                              .min(1)
                              .max(50)
                              .meta({
                                description:
                                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                              })
                              .exactOptional(),
                            usedWlanApCount: z
                              .number()
                              .meta({
                                description: 'The number of WLAN access point used in training',
                              }),
                          })
                          .exactOptional(),
                        trained: z
                          .boolean()
                          .meta({ description: 'True if the POI geofence is trained' }),
                      }),
                      type: z.literal('poi').meta({ description: 'The geofence type.' }),
                    }),
                  ]),
                  id: z.uuid().meta({ description: 'Geofence ID' }),
                }),
              )
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Response body contains an array of geofence objects. `count` indicates the number of returned geofences, and `pageToken` indicates the next available page in the matching result set. If no geofences are found, an object with empty data array is returned.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencesV2: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        body: z.xor([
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
                  .meta({ description: 'The coordinates of the center point of the circle.' }),
                floor: z
                  .object({
                    id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                    level: z
                      .number()
                      .min(-999)
                      .max(999)
                      .meta({ description: 'The floor of the geofence in integer format' })
                      .exactOptional(),
                    name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                  })
                  .meta({ description: 'The building associated with the geofence' })
                  .exactOptional(),
                radius: z
                  .number()
                  .min(0)
                  .meta({ description: 'The radius of the circle in meters.' }),
              })
              .meta({ description: 'An object that defines the area of a circular geofence' }),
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
                    id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                    level: z
                      .number()
                      .min(-999)
                      .max(999)
                      .meta({ description: 'The floor of the geofence in integer format' })
                      .exactOptional(),
                    name: z.string().min(1).max(255).meta({ description: 'The building name' }),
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
              .meta({ description: 'An object that defines the area of a polygonal geofence.' }),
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
                    id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                    level: z
                      .number()
                      .min(-999)
                      .max(999)
                      .meta({ description: 'The floor of the geofence in integer format' })
                      .exactOptional(),
                    name: z.string().min(1).max(255).meta({ description: 'The building name' }),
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
              .meta({ description: 'An object that defines the area of a POI geofence.' })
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
        ]),
      }),
    )
    .output(
      z.object({
        id: z.uuid().meta({ description: 'Geofence ID' }),
        message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencesV2: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencesV2Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencesV2TrainingTest: t.procedure
    .input(
      z.xor([
        z.strictObject({
          after: z
            .int()
            .meta({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
            }),
          before: z
            .int()
            .meta({
              description:
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
            }),
          id: z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
        }),
        z.strictObject({
          wlan: z
            .array(
              z
                .strictObject({
                  band: z
                    .union([z.literal(2.4), z.literal(3.65), z.literal(5)])
                    .meta({
                      description:
                        'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                    })
                    .exactOptional(),
                  mac: z
                    .string()
                    .regex(
                      /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                    )
                    .meta({
                      description:
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                    }),
                  powrx: z
                    .int()
                    .min(-128)
                    .max(0)
                    .meta({
                      description: 'Received signal level (dBm) at the terminal (Optional)',
                    }),
                  timestamp: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Time of the wlan measurement (UTC) (Optional)' })
                    .exactOptional(),
                })
                .meta({ description: 'WLAN measurement' }),
            )
            .min(2)
            .max(128)
            .meta({ description: 'WLAN access points' }),
        }),
      ]),
    )
    .output(
      z.object({
        metadata: z
          .object({
            coordinate: z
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
              .meta({ description: 'Training data position' })
              .exactOptional(),
            timestamp: z
              .int()
              .min(2)
              .max(4102448400000)
              .meta({ description: 'Training data timestamp' })
              .exactOptional(),
            trackingId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              })
              .exactOptional(),
            usedWlanApCount: z
              .number()
              .meta({ description: 'The number of WLAN access point used in training' }),
          })
          .exactOptional(),
        reason: z.string().exactOptional(),
        success: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencesV2Version: t.procedure
    .output(
      z
        .any()
        .meta({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencesV2GeofenceId: t.procedure
    .input(z.object({ geofenceId: z.uuid(), fields: z.array(z.string()).exactOptional() }))
    .output(
      z
        .object({
          geofence: z.xor([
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
                    .meta({ description: 'The coordinates of the center point of the circle.' }),
                  floor: z
                    .object({
                      id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                      level: z
                        .number()
                        .min(-999)
                        .max(999)
                        .meta({ description: 'The floor of the geofence in integer format' })
                        .exactOptional(),
                      name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                    })
                    .meta({ description: 'The building associated with the geofence' })
                    .exactOptional(),
                  radius: z
                    .number()
                    .min(0)
                    .meta({ description: 'The radius of the circle in meters.' }),
                })
                .meta({ description: 'An object that defines the area of a circular geofence' }),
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
                      id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                      level: z
                        .number()
                        .min(-999)
                        .max(999)
                        .meta({ description: 'The floor of the geofence in integer format' })
                        .exactOptional(),
                      name: z.string().min(1).max(255).meta({ description: 'The building name' }),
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
                .meta({ description: 'An object that defines the area of a polygonal geofence.' }),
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
                      id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                      level: z
                        .number()
                        .min(-999)
                        .max(999)
                        .meta({ description: 'The floor of the geofence in integer format' })
                        .exactOptional(),
                      name: z.string().min(1).max(255).meta({ description: 'The building name' }),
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
                .meta({ description: 'An object that defines the area of a POI geofence.' })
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
              trainingStatus: z.object({
                metadata: z
                  .object({
                    coordinate: z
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
                      .meta({ description: 'Training data position' })
                      .exactOptional(),
                    timestamp: z
                      .int()
                      .min(2)
                      .max(4102448400000)
                      .meta({ description: 'Training data timestamp' })
                      .exactOptional(),
                    trackingId: z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({
                        description:
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                      })
                      .exactOptional(),
                    usedWlanApCount: z
                      .number()
                      .meta({ description: 'The number of WLAN access point used in training' }),
                  })
                  .exactOptional(),
                trained: z.boolean().meta({ description: 'True if the POI geofence is trained' }),
              }),
              type: z.literal('poi').meta({ description: 'The geofence type.' }),
            }),
          ]),
          id: z.uuid().meta({ description: 'Geofence ID' }),
        })
        .meta({ description: 'Response body contains a single geofence object' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGeofencesV2GeofenceId: t.procedure
    .input(
      z.object({
        geofenceId: z.uuid(),
        body: z.xor([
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
                  .meta({ description: 'The coordinates of the center point of the circle.' }),
                floor: z
                  .object({
                    id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                    level: z
                      .number()
                      .min(-999)
                      .max(999)
                      .meta({ description: 'The floor of the geofence in integer format' })
                      .exactOptional(),
                    name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                  })
                  .meta({ description: 'The building associated with the geofence' })
                  .exactOptional(),
                radius: z
                  .number()
                  .min(0)
                  .meta({ description: 'The radius of the circle in meters.' }),
              })
              .meta({ description: 'An object that defines the area of a circular geofence' }),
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
                    id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                    level: z
                      .number()
                      .min(-999)
                      .max(999)
                      .meta({ description: 'The floor of the geofence in integer format' })
                      .exactOptional(),
                    name: z.string().min(1).max(255).meta({ description: 'The building name' }),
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
              .meta({ description: 'An object that defines the area of a polygonal geofence.' }),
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
                    id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                    level: z
                      .number()
                      .min(-999)
                      .max(999)
                      .meta({ description: 'The floor of the geofence in integer format' })
                      .exactOptional(),
                    name: z.string().min(1).max(255).meta({ description: 'The building name' }),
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
              .meta({ description: 'An object that defines the area of a POI geofence.' })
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
        ]),
      }),
    )
    .output(
      z
        .object({
          geofence: z.xor([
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
                    .meta({ description: 'The coordinates of the center point of the circle.' }),
                  floor: z
                    .object({
                      id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                      level: z
                        .number()
                        .min(-999)
                        .max(999)
                        .meta({ description: 'The floor of the geofence in integer format' })
                        .exactOptional(),
                      name: z.string().min(1).max(255).meta({ description: 'The building name' }),
                    })
                    .meta({ description: 'The building associated with the geofence' })
                    .exactOptional(),
                  radius: z
                    .number()
                    .min(0)
                    .meta({ description: 'The radius of the circle in meters.' }),
                })
                .meta({ description: 'An object that defines the area of a circular geofence' }),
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
                      id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                      level: z
                        .number()
                        .min(-999)
                        .max(999)
                        .meta({ description: 'The floor of the geofence in integer format' })
                        .exactOptional(),
                      name: z.string().min(1).max(255).meta({ description: 'The building name' }),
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
                .meta({ description: 'An object that defines the area of a polygonal geofence.' }),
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
                      id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                      level: z
                        .number()
                        .min(-999)
                        .max(999)
                        .meta({ description: 'The floor of the geofence in integer format' })
                        .exactOptional(),
                      name: z.string().min(1).max(255).meta({ description: 'The building name' }),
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
                .meta({ description: 'An object that defines the area of a POI geofence.' })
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
          ]),
          id: z.uuid().meta({ description: 'Geofence ID' }),
        })
        .meta({ description: 'Response body contains a single geofence object' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencesV2GeofenceId: t.procedure
    .input(z.object({ geofenceId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencesV2GeofenceIdPoiTraining: t.procedure
    .input(
      z.object({
        geofenceId: z.uuid(),
        body: z.xor([
          z.strictObject({
            after: z
              .int()
              .meta({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
              }),
            before: z
              .int()
              .meta({
                description:
                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
              }),
            id: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
          }),
          z.strictObject({
            wlan: z
              .array(
                z
                  .strictObject({
                    band: z
                      .union([z.literal(2.4), z.literal(3.65), z.literal(5)])
                      .meta({
                        description:
                          'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                      })
                      .exactOptional(),
                    mac: z
                      .string()
                      .regex(
                        /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                      )
                      .meta({
                        description:
                          "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                      }),
                    powrx: z
                      .int()
                      .min(-128)
                      .max(0)
                      .meta({
                        description: 'Received signal level (dBm) at the terminal (Optional)',
                      }),
                    timestamp: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Time of the wlan measurement (UTC) (Optional)' })
                      .exactOptional(),
                  })
                  .meta({ description: 'WLAN measurement' }),
              )
              .min(2)
              .max(128)
              .meta({ description: 'WLAN access points' }),
          }),
        ]),
      }),
    )
    .output(
      z.object({
        trainingStatus: z.object({
          metadata: z
            .object({
              coordinate: z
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
                .meta({ description: 'Training data position' })
                .exactOptional(),
              timestamp: z
                .int()
                .min(2)
                .max(4102448400000)
                .meta({ description: 'Training data timestamp' })
                .exactOptional(),
              trackingId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                })
                .exactOptional(),
              usedWlanApCount: z
                .number()
                .meta({ description: 'The number of WLAN access point used in training' }),
            })
            .exactOptional(),
          trained: z.boolean().meta({ description: 'True if the POI geofence is trained' }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
