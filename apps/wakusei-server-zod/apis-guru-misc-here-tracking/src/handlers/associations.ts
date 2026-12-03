import { os } from '@orpc/server'
import * as z from 'zod'

export const putAssociationsV3DevicesBatchUpdate = os
  .route({
    method: 'PUT',
    path: '/associations/v3/devices/batchUpdate',
    tags: ['Associations'],
    summary: 'Updates rules associations for devices',
    description: 'Updates rules associated with devices.\n',
    successStatus: 201,
    successDescription: 'Successful (no content)',
  })
  .input(
    z.object({
      appId: z.string().min(8).exactOptional(),
      newRules: z
        .strictObject({
          geofenceIds: z
            .array(z.uuid().meta({ description: 'Geofence ID' }))
            .max(15)
            .meta({ description: 'Array of geofence IDs' }),
          ruleIds: z
            .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
            .max(15)
            .meta({ description: 'Array of rule IDs' }),
        })
        .meta({ description: 'Rules to be associated to the devices' }),
      oldRules: z
        .strictObject({
          geofenceIds: z
            .array(z.uuid().meta({ description: 'Geofence ID' }))
            .max(15)
            .meta({ description: 'Array of geofence IDs' }),
          ruleIds: z
            .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
            .max(15)
            .meta({ description: 'Array of rule IDs' }),
        })
        .meta({ description: 'Rules to be disassociated from the devices' }),
      trackingIds: z
        .array(
          z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
        )
        .min(1)
        .max(50)
        .meta({ description: 'Array of tracking IDs (external IDs are also permitted here)' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssociationsV3DevicesTrackingIdBatchCreate = os
  .route({
    method: 'POST',
    path: '/associations/v3/devices/{trackingId}/batchCreate',
    tags: ['Associations'],
    summary: 'Associates rules with a device',
    description: 'Associates rules with the device `trackingId`.\n',
    successStatus: 201,
    successDescription: 'Successful\n\nDevice has been associated with provided rules.\n',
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
      geofenceIds: z
        .array(z.uuid().meta({ description: 'Geofence ID' }))
        .max(15)
        .meta({ description: 'Array of geofence IDs' }),
      ruleIds: z
        .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
        .max(15)
        .meta({ description: 'Array of rule IDs' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssociationsV3DevicesTrackingIdBatchDelete = os
  .route({
    method: 'POST',
    path: '/associations/v3/devices/{trackingId}/batchDelete',
    tags: ['Associations'],
    summary: 'Disassociates rules from a device',
    description: 'Disassociates rules from the device identified by `trackingId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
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
      geofenceIds: z
        .array(z.uuid().meta({ description: 'Geofence ID' }))
        .max(15)
        .meta({ description: 'Array of geofence IDs' }),
      ruleIds: z
        .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
        .max(15)
        .meta({ description: 'Array of rule IDs' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationsV3GeofencesGeofenceId = os
  .route({
    method: 'GET',
    path: '/associations/v3/geofences/{geofenceId}',
    tags: ['Associations'],
    summary: 'Gets all devices associated with a geofence',
    description: 'Gets all devices associated with the geofence `geofenceId`.\n',
    successDescription:
      'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available.\n\nIf no associations are found, an object with empty data array is returned.\n',
  })
  .input(
    z.object({
      geofenceId: z.uuid(),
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
                .object({
                  appId: z
                    .string()
                    .min(8)
                    .meta({
                      description:
                        'Virtual device application ID, only present when the device is virtual',
                    })
                    .exactOptional(),
                  externalId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        'Virtual device external ID, only present when the device is virtual',
                    })
                    .exactOptional(),
                  trackingId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    }),
                })
                .meta({ description: 'Response body contains a single device object.\n' }),
            )
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationsV3Health = os
  .route({
    method: 'GET',
    path: '/associations/v3/health',
    tags: ['Associations'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationsV3RulesRuleId = os
  .route({
    method: 'GET',
    path: '/associations/v3/rules/{ruleId}',
    tags: ['Associations'],
    summary: 'Gets all devices associated with a rule',
    description: 'Gets all devices associated with the rule `ruleId`.\n',
    successDescription:
      'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available.\n\nIf no associations are found, an object with empty data array is returned.\n',
  })
  .input(
    z.object({
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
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
                .object({
                  appId: z
                    .string()
                    .min(8)
                    .meta({
                      description:
                        'Virtual device application ID, only present when the device is virtual',
                    })
                    .exactOptional(),
                  externalId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        'Virtual device external ID, only present when the device is virtual',
                    })
                    .exactOptional(),
                  trackingId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    }),
                })
                .meta({ description: 'Response body contains a single device object.\n' }),
            )
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationsV3SensorsSensorRuleId = os
  .route({
    method: 'GET',
    path: '/associations/v3/sensors/{sensorRuleId}',
    tags: ['Associations'],
    summary: 'Gets all devices associated with a sensor rule',
    description: 'Gets all devices associated with the sensor rule `sensorRuleId`.\n',
    successDescription:
      'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available.\n\nIf no associations are found, an object with empty data array is returned.\n',
  })
  .input(
    z.object({
      sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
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
                .object({
                  appId: z
                    .string()
                    .min(8)
                    .meta({
                      description:
                        'Virtual device application ID, only present when the device is virtual',
                    })
                    .exactOptional(),
                  externalId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        'Virtual device external ID, only present when the device is virtual',
                    })
                    .exactOptional(),
                  trackingId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    }),
                })
                .meta({ description: 'Response body contains a single device object.\n' }),
            )
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationsV3Version = os
  .route({
    method: 'GET',
    path: '/associations/v3/version',
    tags: ['Associations'],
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

export const getAssociationsV3TrackingIdGeofences = os
  .route({
    method: 'GET',
    path: '/associations/v3/{trackingId}/geofences',
    tags: ['Associations'],
    summary: 'Gets geofences associated with a device',
    description: 'Gets a list of geofences associated with the device `trackingId`.\n',
    successDescription:
      "Response body contains an array of geofence objects, `count` specifies the number of returned geofences,\nand `pageToken` indicates the next available page in the matching result set.\n\nIf no geofences are found, an object with empty data array is returned.\nResponse content type can be either JSON or protobuf depending on the 'Content-Type' request header.\n",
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
      pageToken: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['circle', 'polygon', 'poi'])),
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

export const putAssociationsV3TrackingIdGeofencesGeofenceId = os
  .route({
    method: 'PUT',
    path: '/associations/v3/{trackingId}/geofences/{geofenceId}',
    tags: ['Associations'],
    summary: 'Associates a device to a geofence',
    description:
      'Associates the device with `trackingId` to the geofence with `geofenceId`.\nWhenever the device enters or exits the associated geofence, an event is generated.\n',
    successDescription: 'Successful\n\nDevice already associated with the geofence\n',
  })
  .input(
    z.object({
      geofenceId: z.uuid(),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      appId: z.string().min(8).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssociationsV3TrackingIdGeofencesGeofenceId = os
  .route({
    method: 'DELETE',
    path: '/associations/v3/{trackingId}/geofences/{geofenceId}',
    tags: ['Associations'],
    summary: 'Disassociates a device and a geofence',
    description:
      'Deletes an association between the geofence `geofenceId` and the device `trackingId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    z.object({
      geofenceId: z.uuid(),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      appId: z.string().min(8).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationsV3TrackingIdRules = os
  .route({
    method: 'GET',
    path: '/associations/v3/{trackingId}/rules',
    tags: ['Associations'],
    summary: 'Gets rules associated with a device',
    description: 'Gets a list of rules associated with the device `trackingId`.\n',
    successDescription:
      'Response body contains an array of rule objects, count indicating the number of returned rules,\nand pageToken if available.\n\nIf no rule is found, an object with empty data array is returned.\n',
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
              z.object({
                rule: z.xor([
                  z.strictObject({
                    description: z
                      .string()
                      .max(1000)
                      .meta({ description: 'Rule description' })
                      .exactOptional(),
                    name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
                    threshold: z
                      .strictObject({
                        durationS: z
                          .int()
                          .min(0)
                          .max(2147483647)
                          .meta({ description: 'Duration in seconds' }),
                      })
                      .meta({
                        description:
                          'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                      }),
                    type: z.literal('detention').meta({ description: 'The rule type' }),
                  }),
                  z.strictObject({
                    description: z
                      .string()
                      .max(1000)
                      .meta({ description: 'Rule description' })
                      .exactOptional(),
                    name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
                    threshold: z
                      .strictObject({
                        durationS: z
                          .int()
                          .min(0)
                          .max(2147483647)
                          .meta({ description: 'Duration in seconds' }),
                      })
                      .meta({
                        description:
                          'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                      }),
                    type: z.literal('dwelling').meta({ description: 'The rule type' }),
                  }),
                  z.strictObject({
                    description: z
                      .string()
                      .max(1000)
                      .meta({ description: 'Rule description' })
                      .exactOptional(),
                    name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
                    threshold: z
                      .strictObject({
                        durationS: z
                          .int()
                          .min(0)
                          .max(2147483647)
                          .meta({ description: 'Duration in seconds' }),
                      })
                      .meta({
                        description:
                          'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                      }),
                    type: z.literal('utilization').meta({ description: 'The rule type' }),
                  }),
                  z.strictObject({
                    description: z
                      .string()
                      .max(1000)
                      .meta({ description: 'Rule description' })
                      .exactOptional(),
                    name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
                    type: z.literal('online').meta({ description: 'The rule type' }),
                  }),
                ]),
                ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
              }),
            )
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Response body contains an array of rule objects, count indicating the number of returned rules,\nand pageToken if available. If no rules are found, an object with empty data array is returned.\n',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssociationsV3TrackingIdRulesRuleId = os
  .route({
    method: 'PUT',
    path: '/associations/v3/{trackingId}/rules/{ruleId}',
    tags: ['Associations'],
    summary: 'Associates a device to a rule',
    description:
      'Associates the device with `trackingId` to the rule with `ruleId`.\nWhenever the device behaviour triggers the rule, an event is generated.\n',
    successDescription: 'Successful\n\nDevice already associated with the rule\n',
  })
  .input(
    z.object({
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      appId: z.string().min(8).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssociationsV3TrackingIdRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/associations/v3/{trackingId}/rules/{ruleId}',
    tags: ['Associations'],
    summary: 'Disassociates a device and a rule',
    description: 'Deletes an association between the rule `ruleId` and the device `trackingId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    z.object({
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      appId: z.string().min(8).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationsV3TrackingIdSensors = os
  .route({
    method: 'GET',
    path: '/associations/v3/{trackingId}/sensors',
    tags: ['Associations'],
    summary: 'Gets sensor rules associated with a device',
    description: 'Gets a list of sensor rules associated with the device `trackingId`.\n',
    successDescription:
      'Response body contains an array of sensor rule objects, count indicating the number of returned sensor rules,\nand pageToken if available.\n\nIf no sensor rule is found, an object with empty data array is returned.\n',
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
                .object({
                  description: z.string().exactOptional(),
                  id: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
                  name: z.string().exactOptional(),
                  range: z
                    .object({
                      begin: z.number().meta({ description: 'The lower threshold value.' }),
                      end: z.number().meta({ description: 'The upper threshold value.' }),
                    })
                    .exactOptional(),
                  threshold: z
                    .object({ value: z.number().meta({ description: 'Threshold value' }) })
                    .exactOptional(),
                  type: z
                    .enum([
                      'attach',
                      'battery',
                      'humidity',
                      'pressure',
                      'tamper',
                      'temperature',
                      'acceleration',
                    ])
                    .meta({ description: 'The sensor type.' }),
                })
                .meta({ description: 'Response body contains a single sensor rule object' }),
            )
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssociationsV3TrackingIdSensorsSensorRuleId = os
  .route({
    method: 'PUT',
    path: '/associations/v3/{trackingId}/sensors/{sensorRuleId}',
    tags: ['Associations'],
    summary: 'Associates a device with a sensor rule',
    description:
      'Associates the device with `trackingId` to the sensor rule with `sensorRuleId`.\n\nA single device can only have one sensor rule per sensor type associated.\n\nThe associated sensor rule settings will be automatically synchronised to the `system.sensorAlarmConfig` section of the device\n`desired shadow`.\n\nEvery time the associated sensor rule gets triggered by the device ingestion, an event will be generated.\n',
    successDescription: 'Successful\n\nDevice already associated with the sensor rule\n',
  })
  .input(
    z.object({
      sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      appId: z.string().min(8).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssociationsV3TrackingIdSensorsSensorRuleId = os
  .route({
    method: 'DELETE',
    path: '/associations/v3/{trackingId}/sensors/{sensorRuleId}',
    tags: ['Associations'],
    summary: 'Disassociates a device and a sensor rule',
    description:
      'Deletes the association between the sensor rule `sensorRuleId` and the device `trackingId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    z.object({
      sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      appId: z.string().min(8).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
