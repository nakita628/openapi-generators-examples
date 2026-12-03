import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDeviceAssociationsV2Health = os
  .route({
    method: 'GET',
    path: '/device-associations/v2/health',
    tags: ['Device Associations'],
    summary: 'Gets service health',
    deprecated: true,
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    v.pipe(
      v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
      v.metadata({ examples: [{ message: 'healthy' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAssociationsV2Version = os
  .route({
    method: 'GET',
    path: '/device-associations/v2/version',
    tags: ['Device Associations'],
    summary: 'Gets service version',
    deprecated: true,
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

export const getDeviceAssociationsV2TrackingIdGeofences = os
  .route({
    method: 'GET',
    path: '/device-associations/v2/{trackingId}/geofences',
    tags: ['Device Associations'],
    summary: 'Gets geofences associated with a device',
    description: 'Gets all geofences associated with the device with `trackingId`.',
    deprecated: true,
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
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
