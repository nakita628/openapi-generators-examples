import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const geofencesRouter = t.router({
  getGeofencesV2: t.procedure
    .input(
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        floor: v.optional(
          v.union([
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                  v.description('ID of the venue, which is associated with the geofence'),
                ),
              }),
            ),
            v.pipe(
              v.literal('null'),
              v.description(
                'Null option can be used to query for geofences without a floor property',
              ),
            ),
          ]),
        ),
        type: v.optional(v.array(v.picklist(['circle', 'polygon', 'poi']))),
        bbox: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                v.description('Latitude and longitude of Northwest and Southeast corners.'),
              ),
            ),
            v.length(4),
          ),
        ),
        fields: v.optional(v.array(v.string())),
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
                v.description(
                  'A token that can be used to retrieve the next page of the response.',
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencesV2: t.procedure
    .input(
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        body: v.union([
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
            type: v.pipe(v.literal('poi'), v.description('The geofence type.')),
          }),
        ]),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Geofence ID'),
        ),
        message: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencesV2: t.procedure
    .input(
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencesV2Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencesV2TrainingTest: t.procedure
    .input(
      v.union([
        v.strictObject({
          after: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
            ),
          ),
          before: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        }),
        v.strictObject({
          wlan: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.strictObject({
                    band: v.optional(
                      v.pipe(
                        v.union([v.literal(2.4), v.literal(3.65), v.literal(5)]),
                        v.description(
                          'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                        ),
                      ),
                    ),
                    mac: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                        ),
                      ),
                      v.description(
                        "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                      ),
                    ),
                    powrx: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                      v.description('Received signal level (dBm) at the terminal (Optional)'),
                    ),
                    timestamp: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Time of the wlan measurement (UTC) (Optional)'),
                      ),
                    ),
                  }),
                  v.description('WLAN measurement'),
                ),
              ),
              v.minLength(2),
              v.maxLength(128),
            ),
            v.description('WLAN access points'),
          ),
        }),
      ]),
    )
    .output(
      v.object({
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
                v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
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
        reason: v.optional(v.string()),
        success: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencesV2Version: t.procedure
    .output(
      v.pipe(
        v.any(),
        v.description(
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofencesV2GeofenceId: t.procedure
    .input(
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.pipe(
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
                        v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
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
                trained: v.pipe(v.boolean(), v.description('True if the POI geofence is trained')),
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
        v.description('Response body contains a single geofence object'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGeofencesV2GeofenceId: t.procedure
    .input(
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: v.union([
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
            type: v.pipe(v.literal('poi'), v.description('The geofence type.')),
          }),
        ]),
      }),
    )
    .output(
      v.pipe(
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
        v.description('Response body contains a single geofence object'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencesV2GeofenceId: t.procedure
    .input(
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofencesV2GeofenceIdPoiTraining: t.procedure
    .input(
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: v.union([
          v.strictObject({
            after: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
              ),
            ),
            before: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
              ),
            ),
            id: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            ),
          }),
          v.strictObject({
            wlan: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.strictObject({
                      band: v.optional(
                        v.pipe(
                          v.union([v.literal(2.4), v.literal(3.65), v.literal(5)]),
                          v.description(
                            'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
                          ),
                        ),
                      ),
                      mac: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/,
                          ),
                        ),
                        v.description(
                          "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                        ),
                      ),
                      powrx: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(-128), v.maxValue(0)),
                        v.description('Received signal level (dBm) at the terminal (Optional)'),
                      ),
                      timestamp: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Time of the wlan measurement (UTC) (Optional)'),
                        ),
                      ),
                    }),
                    v.description('WLAN measurement'),
                  ),
                ),
                v.minLength(2),
                v.maxLength(128),
              ),
              v.description('WLAN access points'),
            ),
          }),
        ]),
      }),
    )
    .output(
      v.object({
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
                  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(4102448400000)),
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
          trained: v.pipe(v.boolean(), v.description('True if the POI geofence is trained')),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
