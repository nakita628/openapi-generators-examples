import { os } from '@orpc/server'
import * as z from 'zod'

export const getGeofencesV2 = os
  .route({
    method: 'GET',
    path: '/geofences/v2',
    tags: ['Geofences'],
    summary: 'Gets all geofences',
    description:
      'Gets all geofences of a project. \nResults can be filtered by using the query parameters.\nIndoor geofences with the `floor` properties\nmay be filtered by `floor[id]`, which specifies the ID of the venue associated with the geofence.\n',
    successDescription:
      "Response body contains an array of geofence objects, `count` specifies the number of returned geofences,\nand `pageToken` indicates the next available page in the matching result set.\n\nIf no geofences are found, an object with empty data array is returned.\nResponse content type can be either JSON or protobuf depending on the 'Content-Type' request header.\n",
  })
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
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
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
      type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['circle', 'polygon', 'poi'])),
        )
        .exactOptional(),
      bbox: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number().min(-180).max(180),
                )
                .meta({
                  description: 'Latitude and longitude of Northwest and Southeast corners.',
                }),
            )
            .length(4),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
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
                            id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                            level: z
                              .number()
                              .min(-999)
                              .max(999)
                              .meta({ description: 'The floor of the geofence in integer format' })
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
                            id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                            level: z
                              .number()
                              .min(-999)
                              .max(999)
                              .meta({ description: 'The floor of the geofence in integer format' })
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
                            id: z.string().min(1).max(100).meta({ description: 'The building ID' }),
                            level: z
                              .number()
                              .min(-999)
                              .max(999)
                              .meta({ description: 'The floor of the geofence in integer format' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGeofencesV2 = os
  .route({
    method: 'POST',
    path: '/geofences/v2',
    tags: ['Geofences'],
    summary: 'Creates a geofence',
    description:
      'One can specify a geofence as a circle, as a polygon or as POI (Point of Interest). One can also\nassign a name and a description to each geofence to help identify them.\n\nCircle\n---\n\nSpecify coordinates of the center point of the circle and a radius in\nmeters.\n\n```json\n    {\n      "name": "Home",\n      "type": "circle",\n      "definition": {\n        "center": {\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        },\n        "radius": 100\n      },\n      "description": "Small area around my house."\n    }\n```\n\nPolygon\n---\n\nSpecify an array of points. A minimum of three points is required.\n\n*NOTE: If the array of points does not describe a closed polygon, the polygon is\nautomatically closed between the last and first points.*\n\n```json\n    {\n      "name": "Work",\n      "type": "polygon",\n      "definition": {\n        "points": [{\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        }, {\n          "lat": 52.530443,\n          "lng": 13.38482003\n        }, {\n          "lat": 52.5308298,\n          "lng": 13.38492235\n        }]\n      },\n      "description": "The area around work."\n    }\n```\n\nIndoor geofence\n---\n\nCircular and polygonal geofences can be both outdoors and indoors.\nTo create a `circular` `indoor` geofence, add the `floor` property to the request body.\n\n```json\n    {\n      "name": "Office indoor",\n      "type": "circle",\n      "definition": {\n        "center": {\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        },\n        "radius": 20,\n        "floor": {\n          "level": 2,\n          "id": "DM_1234",\n          "name": "Office floor 2"\n        }\n      },\n      "description": "Floor 2 of the office."\n    }\n\n```\n\nPOI geofence\n---\n\nSpecify location details of a POI geofence for its initial creation.\n\nAfter the POI geofence has been created, it will need to be trained.\nThe POI geofence boundary is defined using radio measurements.\nThe POI geofence is trained using a telemetry \nthat a device has ingested while being at this desired point of interest.\n\nFor a trained POI geofence, an associated device is considered to be inside the \ngeofence when the radio measurements of the device-ingested telemetry and \nthe training data match.\n\n```json\n    {\n      "name": "POI room in the office",\n      "type": "poi",\n      "definition": {\n        "location": {\n          "room": ROOM_201,\n          "address": Invalidenstrasse 116,\n          "country": Germany,\n          "position": {\n            "lat": 52.5308398,\n            "lng": 13.38490035\n          }\n        },\n        "floor": {\n          "level": 2,\n          "id": "DM_1234",\n          "name": "Office floor 2"\n        }\n      },\n      "description": "A room where goods should be delivered."\n    }\n```\n\nSuccessful requests have the HTTP status 201 and the response body provides\nthe ID of the created geofence.\n',
    successStatus: 201,
    successDescription: 'Created\n\nThe geofence was successfully created.\n',
  })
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
  .output(
    z.object({
      id: z.uuid().meta({ description: 'Geofence ID' }),
      message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGeofencesV2 = os
  .route({
    method: 'DELETE',
    path: '/geofences/v2',
    tags: ['Geofences'],
    summary: 'Deletes all geofences',
    description:
      'Deletes all geofences of a project.\n\nIf a geofence is associated with a stock rule, the rule will also be deleted.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
    successStatus: 204,
    successDescription:
      'Successful (no content)\n\nAll geofence definitions were successfully deleted.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGeofencesV2Health = os
  .route({
    method: 'GET',
    path: '/geofences/v2/health',
    tags: ['Geofences'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGeofencesV2TrainingTest = os
  .route({
    method: 'POST',
    path: '/geofences/v2/trainingTest',
    tags: ['Geofences'],
    summary: 'Checks if a POI geofence training is possible with the given parameters',
    description:
      'Checks if a POI geofence training is possible with the given request parameters.\n\nThe request body contains a training data sample in form of either a device tracking ID \nalong with a specific time range for the ingested device telemetry or a WLAN scan.\n',
    successDescription:
      'Returns an object indicating if the training is possible with the given parameters\n',
  })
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
                  .meta({ description: 'Received signal level (dBm) at the terminal (Optional)' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGeofencesV2Version = os
  .route({
    method: 'GET',
    path: '/geofences/v2/version',
    tags: ['Geofences'],
    summary: 'Gets service version',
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

export const getGeofencesV2GeofenceId = os
  .route({
    method: 'GET',
    path: '/geofences/v2/{geofenceId}',
    tags: ['Geofences'],
    summary: 'Gets a single geofence',
    description: 'Gets details of a single geofence identified by the `geofenceId`.\n',
    successDescription:
      "Response body contains a single geofence object.\nResponse content type can be either JSON or protobuf depending on the 'Content-Type' request header.\n",
  })
  .input(
    z.object({
      geofenceId: z.uuid(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGeofencesV2GeofenceId = os
  .route({
    method: 'PUT',
    path: '/geofences/v2/{geofenceId}',
    tags: ['Geofences'],
    summary: 'Updates a single geofence',
    description:
      'Updates the geofence `type`, `name`, `description` or `definition` property. \nThe old geofence will be replaced by the new one, and hence the full set of the \ngeofence properties must be provided in the request body. \n`POI` geofence type cannot be changed to `circle` or `polygon` and vice versa.\n\nIf the update was successful, the response will contain the updated geofence details.\n',
    successDescription: 'Successful\n\nThe geofence definition was updated.\n',
  })
  .input(z.object({ geofenceId: z.uuid() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGeofencesV2GeofenceId = os
  .route({
    method: 'DELETE',
    path: '/geofences/v2/{geofenceId}',
    tags: ['Geofences'],
    summary: 'Deletes a geofence',
    description: 'Deletes a single geofence identified by the `geofenceId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(z.object({ geofenceId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGeofencesV2GeofenceIdPoiTraining = os
  .route({
    method: 'POST',
    path: '/geofences/v2/{geofenceId}/poiTraining',
    tags: ['Geofences'],
    summary: 'Trains a POI geofence',
    description:
      'Trains the POI geofence `geofenceId` using a device telemetry.\nThe POI geofence boundary is defined using radio measurements.\nThe geofence is trained using a telemetry that the device with `trackingId` has ingested \nduring the specified time range, while being at this point of interest.\nOnly telemetries that have been ingested during the last 24 hours can be used in the training.\n\nOptionally, a WLAN scan be used for the training.\n',
    successDescription: 'The POI geofence was trained successfully\n',
  })
  .input(z.object({ geofenceId: z.uuid() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
