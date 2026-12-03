import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      newRules: v.pipe(
        v.strictObject({
          geofenceIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Geofence ID'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of geofence IDs'),
          ),
          ruleIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of rule IDs'),
          ),
        }),
        v.description('Rules to be associated to the devices'),
      ),
      oldRules: v.pipe(
        v.strictObject({
          geofenceIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Geofence ID'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of geofence IDs'),
          ),
          ruleIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
              ),
              v.maxLength(15),
            ),
            v.description('Array of rule IDs'),
          ),
        }),
        v.description('Rules to be disassociated from the devices'),
      ),
      trackingIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(50),
        ),
        v.description('Array of tracking IDs (external IDs are also permitted here)'),
      ),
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
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      geofenceIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Geofence ID'),
            ),
          ),
          v.maxLength(15),
        ),
        v.description('Array of geofence IDs'),
      ),
      ruleIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Must be a valid UUIDv4.\n'),
            ),
          ),
          v.maxLength(15),
        ),
        v.description('Array of rule IDs'),
      ),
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
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      geofenceIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Geofence ID'),
            ),
          ),
          v.maxLength(15),
        ),
        v.description('Array of geofence IDs'),
      ),
      ruleIds: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Must be a valid UUIDv4.\n'),
            ),
          ),
          v.maxLength(15),
        ),
        v.description('Array of rule IDs'),
      ),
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
    v.object({
      geofenceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pageToken: v.optional(v.string()),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            data: v.array(
              v.pipe(
                v.object({
                  appId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(8)),
                      v.description(
                        'Virtual device application ID, only present when the device is virtual',
                      ),
                    ),
                  ),
                  externalId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description(
                        'Virtual device external ID, only present when the device is virtual',
                      ),
                    ),
                  ),
                  trackingId: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    ),
                  ),
                }),
                v.description('Response body contains a single device object.\n'),
              ),
            ),
          }),
        ),
      ]),
      v.description(
        'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
      ),
    ),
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
    v.pipe(
      v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
      v.metadata({ examples: [{ message: 'healthy' }] }),
    ),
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
    v.object({
      ruleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
      pageToken: v.optional(v.string()),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            data: v.array(
              v.pipe(
                v.object({
                  appId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(8)),
                      v.description(
                        'Virtual device application ID, only present when the device is virtual',
                      ),
                    ),
                  ),
                  externalId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description(
                        'Virtual device external ID, only present when the device is virtual',
                      ),
                    ),
                  ),
                  trackingId: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    ),
                  ),
                }),
                v.description('Response body contains a single device object.\n'),
              ),
            ),
          }),
        ),
      ]),
      v.description(
        'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
      ),
    ),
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
    v.object({
      sensorRuleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
      pageToken: v.optional(v.string()),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            data: v.array(
              v.pipe(
                v.object({
                  appId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(8)),
                      v.description(
                        'Virtual device application ID, only present when the device is virtual',
                      ),
                    ),
                  ),
                  externalId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description(
                        'Virtual device external ID, only present when the device is virtual',
                      ),
                    ),
                  ),
                  trackingId: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    ),
                  ),
                }),
                v.description('Response body contains a single device object.\n'),
              ),
            ),
          }),
        ),
      ]),
      v.description(
        'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
      ),
    ),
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
    v.pipe(
      v.any(),
      v.description(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    ),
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
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      pageToken: v.optional(v.string()),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['circle', 'polygon', 'poi'])),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            data: v.array(
              v.object({
                geofence: v.union([
                  v.object({
                    definition: v.pipe(
                      v.object({
                        center: v.pipe(
                          v.object({
                            lat: v.pipe(
                              v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                              v.description(
                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                              ),
                            ),
                            lng: v.pipe(
                              v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                              v.description(
                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                              ),
                            ),
                          }),
                          v.description('The coordinates of the center point of the circle.'),
                        ),
                        floor: v.optional(
                          v.pipe(
                            v.object({
                              id: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                                v.description('The building ID'),
                              ),
                              level: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                  v.description('The floor of the geofence in integer format'),
                                ),
                              ),
                              name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                                v.description('The building name'),
                              ),
                            }),
                            v.description('The building associated with the geofence'),
                          ),
                        ),
                        radius: v.pipe(
                          v.pipe(v.number(), v.minValue(0)),
                          v.description('The radius of the circle in meters.'),
                        ),
                      }),
                      v.description('An object that defines the area of a circular geofence'),
                    ),
                    description: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(1000)),
                        v.description(
                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                        ),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(50)),
                        v.description('A human-readable name of the geofence.'),
                      ),
                    ),
                    type: v.pipe(v.literal('circle'), v.description('The geofence type.')),
                  }),
                  v.object({
                    definition: v.pipe(
                      v.object({
                        floor: v.optional(
                          v.pipe(
                            v.object({
                              id: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                                v.description('The building ID'),
                              ),
                              level: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                  v.description('The floor of the geofence in integer format'),
                                ),
                              ),
                              name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                                v.description('The building name'),
                              ),
                            }),
                            v.description('The building associated with the geofence'),
                          ),
                        ),
                        points: v.pipe(
                          v.pipe(
                            v.array(
                              v.object({
                                lat: v.pipe(
                                  v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                  v.description(
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  ),
                                ),
                                lng: v.pipe(
                                  v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                  v.description(
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  ),
                                ),
                              }),
                            ),
                            v.minLength(3),
                            v.maxLength(10),
                          ),
                          v.description(
                            'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                          ),
                        ),
                      }),
                      v.description('An object that defines the area of a polygonal geofence.'),
                    ),
                    description: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(1000)),
                        v.description(
                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                        ),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(50)),
                        v.description('A human-readable name of the geofence.'),
                      ),
                    ),
                    type: v.pipe(v.literal('polygon'), v.description('The geofence type.')),
                  }),
                  v.object({
                    definition: v.optional(
                      v.pipe(
                        v.partial(
                          v.object({
                            floor: v.pipe(
                              v.object({
                                id: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                                  v.description('The building ID'),
                                ),
                                level: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.minValue(-999), v.maxValue(999)),
                                    v.description('The floor of the geofence in integer format'),
                                  ),
                                ),
                                name: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                                  v.description('The building name'),
                                ),
                              }),
                              v.description('The building associated with the geofence'),
                            ),
                            location: v.pipe(
                              v.partial(
                                v.object({
                                  address: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                                    v.description('Address'),
                                  ),
                                  country: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                                    v.description('Country'),
                                  ),
                                  position: v.pipe(
                                    v.object({
                                      lat: v.pipe(
                                        v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                        v.description(
                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                        ),
                                      ),
                                      lng: v.pipe(
                                        v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                        v.description(
                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                        ),
                                      ),
                                    }),
                                    v.description('Coordinates for visualization purposes'),
                                  ),
                                  room: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                                    v.description('The room ID'),
                                  ),
                                }),
                              ),
                              v.description('Details of the geofence location'),
                            ),
                          }),
                        ),
                        v.description('An object that defines the area of a POI geofence.'),
                      ),
                    ),
                    description: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(1000)),
                        v.description(
                          'A description of the area that the geofence encloses and the purpose of the geofence.',
                        ),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(50)),
                        v.description('A human-readable name of the geofence.'),
                      ),
                    ),
                    trainingStatus: v.object({
                      metadata: v.optional(
                        v.object({
                          coordinate: v.optional(
                            v.pipe(
                              v.object({
                                lat: v.pipe(
                                  v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                                  v.description(
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  ),
                                ),
                                lng: v.pipe(
                                  v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                                  v.description(
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  ),
                                ),
                              }),
                              v.description('Training data position'),
                            ),
                          ),
                          timestamp: v.optional(
                            v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(2),
                                v.maxValue(4102448400000),
                              ),
                              v.description('Training data timestamp'),
                            ),
                          ),
                          trackingId: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                              v.description(
                                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                              ),
                            ),
                          ),
                          usedWlanApCount: v.pipe(
                            v.number(),
                            v.description('The number of WLAN access point used in training'),
                          ),
                        }),
                      ),
                      trained: v.pipe(
                        v.boolean(),
                        v.description('True if the POI geofence is trained'),
                      ),
                    }),
                    type: v.pipe(v.literal('poi'), v.description('The geofence type.')),
                  }),
                ]),
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Geofence ID'),
                ),
              }),
            ),
          }),
        ),
      ]),
      v.description(
        'Response body contains an array of geofence objects. `count` indicates the number of returned geofences, and `pageToken` indicates the next available page in the matching result set. If no geofences are found, an object with empty data array is returned.',
      ),
    ),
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
    v.object({
      geofenceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
    v.object({
      geofenceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      pageToken: v.optional(v.string()),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            data: v.array(
              v.object({
                rule: v.union([
                  v.strictObject({
                    description: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(1000)),
                        v.description('Rule description'),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                    ),
                    threshold: v.pipe(
                      v.strictObject({
                        durationS: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                          v.description('Duration in seconds'),
                        ),
                      }),
                      v.description(
                        'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                      ),
                    ),
                    type: v.pipe(v.literal('detention'), v.description('The rule type')),
                  }),
                  v.strictObject({
                    description: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(1000)),
                        v.description('Rule description'),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                    ),
                    threshold: v.pipe(
                      v.strictObject({
                        durationS: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                          v.description('Duration in seconds'),
                        ),
                      }),
                      v.description(
                        'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                      ),
                    ),
                    type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
                  }),
                  v.strictObject({
                    description: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(1000)),
                        v.description('Rule description'),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                    ),
                    threshold: v.pipe(
                      v.strictObject({
                        durationS: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                          v.description('Duration in seconds'),
                        ),
                      }),
                      v.description(
                        'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                      ),
                    ),
                    type: v.pipe(v.literal('utilization'), v.description('The rule type')),
                  }),
                  v.strictObject({
                    description: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(1000)),
                        v.description('Rule description'),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
                    ),
                    type: v.pipe(v.literal('online'), v.description('The rule type')),
                  }),
                ]),
                ruleId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Must be a valid UUIDv4.\n'),
                ),
              }),
            ),
          }),
        ),
      ]),
      v.description(
        'Response body contains an array of rule objects, count indicating the number of returned rules,\nand pageToken if available. If no rules are found, an object with empty data array is returned.\n',
      ),
    ),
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
    v.object({
      ruleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
    v.object({
      ruleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      pageToken: v.optional(v.string()),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            data: v.array(
              v.pipe(
                v.object({
                  description: v.optional(v.string()),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                  name: v.optional(v.string()),
                  range: v.optional(
                    v.object({
                      begin: v.pipe(v.number(), v.description('The lower threshold value.')),
                      end: v.pipe(v.number(), v.description('The upper threshold value.')),
                    }),
                  ),
                  threshold: v.optional(
                    v.object({ value: v.pipe(v.number(), v.description('Threshold value')) }),
                  ),
                  type: v.pipe(
                    v.picklist([
                      'attach',
                      'battery',
                      'humidity',
                      'pressure',
                      'tamper',
                      'temperature',
                      'acceleration',
                    ]),
                    v.description('The sensor type.'),
                  ),
                }),
                v.description('Response body contains a single sensor rule object'),
              ),
            ),
          }),
        ),
      ]),
      v.description(
        'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
      ),
    ),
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
    v.object({
      sensorRuleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
    v.object({
      sensorRuleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
