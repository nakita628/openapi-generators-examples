import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      'pageToken?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'floor?': type(
        type({
          'id?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('ID of the venue, which is associated with the geofence'),
        }),
      ).or(
        type("'null'").describe(
          'Null option can be used to query for geofences without a floor property',
        ),
      ),
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'circle' | 'polygon' | 'poi'").array(),
      ),
      'bbox?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= -180 & number <= 180')
              .describe('Latitude and longitude of Northwest and Southeast corners.'),
          ).array(),
        ).and(type('unknown[] == 4')),
      ),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(
    type(
      type({
        'count?': type('number.integer >= 0 & number.integer <= 100').describe(
          'The number of items in the response.',
        ),
        'pageToken?': type('string').describe(
          'A token that can be used to retrieve the next page of the response.',
        ),
      }),
    )
      .and(
        type({
          'data?': type(
            type({
              geofence: type(
                type(
                  type({
                    definition: type({
                      center: type({
                        lat: type('number >= -90 & number <= 90').describe(
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        ),
                        lng: type('number >= -180 & number <= 180').describe(
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        ),
                      }).describe('The coordinates of the center point of the circle.'),
                      'floor?': type({
                        id: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                          )
                          .describe('The building ID'),
                        'level?': type('number >= -999 & number <= 999').describe(
                          'The floor of the geofence in integer format',
                        ),
                        name: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                          )
                          .describe('The building name'),
                      }).describe('The building associated with the geofence'),
                      radius: type('number >= 0').describe('The radius of the circle in meters.'),
                    }).describe('An object that defines the area of a circular geofence'),
                    'description?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                      )
                      .describe(
                        'A description of the area that the geofence encloses and the purpose of the geofence.',
                      ),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('A human-readable name of the geofence.'),
                    type: type("'circle'").describe('The geofence type.'),
                  }),
                ).or(
                  type({
                    definition: type({
                      'floor?': type({
                        id: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                          )
                          .describe('The building ID'),
                        'level?': type('number >= -999 & number <= 999').describe(
                          'The floor of the geofence in integer format',
                        ),
                        name: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                          )
                          .describe('The building name'),
                      }).describe('The building associated with the geofence'),
                      points: type(
                        type(
                          type({
                            lat: type('number >= -90 & number <= 90').describe(
                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            ),
                            lng: type('number >= -180 & number <= 180').describe(
                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            ),
                          }),
                        ).array(),
                      )
                        .and(type('3 <= unknown[] <= 10'))
                        .describe(
                          'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                        ),
                    }).describe('An object that defines the area of a polygonal geofence.'),
                    'description?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                      )
                      .describe(
                        'A description of the area that the geofence encloses and the purpose of the geofence.',
                      ),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('A human-readable name of the geofence.'),
                    type: type("'polygon'").describe('The geofence type.'),
                  }),
                ),
              ).or(
                type({
                  'definition?': type({
                    'floor?': type({
                      id: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                        )
                        .describe('The building ID'),
                      'level?': type('number >= -999 & number <= 999').describe(
                        'The floor of the geofence in integer format',
                      ),
                      name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                        )
                        .describe('The building name'),
                    }).describe('The building associated with the geofence'),
                    'location?': type({
                      'address?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                        )
                        .describe('Address'),
                      'country?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                        )
                        .describe('Country'),
                      'position?': type({
                        lat: type('number >= -90 & number <= 90').describe(
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        ),
                        lng: type('number >= -180 & number <= 180').describe(
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        ),
                      }).describe('Coordinates for visualization purposes'),
                      'room?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                        )
                        .describe('The room ID'),
                    }).describe('Details of the geofence location'),
                  }).describe('An object that defines the area of a POI geofence.'),
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe(
                      'A description of the area that the geofence encloses and the purpose of the geofence.',
                    ),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('A human-readable name of the geofence.'),
                  trainingStatus: type({
                    'metadata?': type({
                      'coordinate?': type({
                        lat: type('number >= -90 & number <= 90').describe(
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                        ),
                        lng: type('number >= -180 & number <= 180').describe(
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                        ),
                      }).describe('Training data position'),
                      'timestamp?': type(
                        'number.integer >= 2 & number.integer <= 4102448400000',
                      ).describe('Training data timestamp'),
                      'trackingId?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe(
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                        ),
                      usedWlanApCount: type('number').describe(
                        'The number of WLAN access point used in training',
                      ),
                    }),
                    trained: type('boolean').describe('True if the POI geofence is trained'),
                  }),
                  type: type("'poi'").describe('The geofence type.'),
                }),
              ),
              id: type('string.uuid').describe('Geofence ID'),
            }),
          ).array(),
        }),
      )
      .describe(
        'Response body contains an array of geofence objects. `count` indicates the number of returned geofences, and `pageToken` indicates the next available page in the matching result set. If no geofences are found, an object with empty data array is returned.',
      ),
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
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
    }),
  )
  .output(type({ id: type('string.uuid').describe('Geofence ID'), 'message?': 'string' }))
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
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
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
  .output(type({ 'message?': type('string').describe('Health status') }))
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
    type(
      type({
        after: type('number.integer').describe(
          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must be within the past 24 hours from the current timestamp\n',
        ),
        before: type('number.integer').describe(
          'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe value must not be greater than current timestamp\n',
        ),
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        '+': 'reject',
      }),
    ).or(
      type({
        wlan: type(
          type(
            type({
              'band?': type('2.4 | 3.65 | 5').describe(
                'Frequency range (GHz). Allowed values are 2.4, 3.65, and 5. (Possible future values include 4.9, 5.9, 60, and 900.)',
              ),
              mac: type('string')
                .and(/^(([a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2})|(([a-fA-F0-9]{2}-){5}[a-fA-F0-9]{2})$/)
                .describe(
                  "The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix '_nomap', the AP should not be used for positioning. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell.",
                ),
              powrx: type('number.integer >= -128 & number.integer <= 0').describe(
                'Received signal level (dBm) at the terminal (Optional)',
              ),
              'timestamp?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Time of the wlan measurement (UTC) (Optional)'),
              '+': 'reject',
            }).describe('WLAN measurement'),
          ).array(),
        )
          .and(type('2 <= unknown[] <= 128'))
          .describe('WLAN access points'),
        '+': 'reject',
      }),
    ),
  )
  .output(
    type({
      'metadata?': type({
        'coordinate?': type({
          lat: type('number >= -90 & number <= 90').describe(
            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
          ),
          lng: type('number >= -180 & number <= 180').describe(
            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
          ),
        }).describe('Training data position'),
        'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
          'Training data timestamp',
        ),
        'trackingId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        usedWlanApCount: type('number').describe(
          'The number of WLAN access point used in training',
        ),
      }),
      'reason?': 'string',
      success: 'boolean',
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
    type('unknown').describe(
      'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
    ),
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
    type({
      geofenceId: type('string.uuid'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(
    type({
      geofence: type(
        type(
          type({
            definition: type({
              center: type({
                lat: type('number >= -90 & number <= 90').describe(
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                ),
                lng: type('number >= -180 & number <= 180').describe(
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                ),
              }).describe('The coordinates of the center point of the circle.'),
              'floor?': type({
                id: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The building ID'),
                'level?': type('number >= -999 & number <= 999').describe(
                  'The floor of the geofence in integer format',
                ),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('The building name'),
              }).describe('The building associated with the geofence'),
              radius: type('number >= 0').describe('The radius of the circle in meters.'),
            }).describe('An object that defines the area of a circular geofence'),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A human-readable name of the geofence.'),
            type: type("'circle'").describe('The geofence type.'),
          }),
        ).or(
          type({
            definition: type({
              'floor?': type({
                id: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The building ID'),
                'level?': type('number >= -999 & number <= 999').describe(
                  'The floor of the geofence in integer format',
                ),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('The building name'),
              }).describe('The building associated with the geofence'),
              points: type(
                type(
                  type({
                    lat: type('number >= -90 & number <= 90').describe(
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    ),
                    lng: type('number >= -180 & number <= 180').describe(
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    ),
                  }),
                ).array(),
              )
                .and(type('3 <= unknown[] <= 10'))
                .describe(
                  'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                ),
            }).describe('An object that defines the area of a polygonal geofence.'),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A human-readable name of the geofence.'),
            type: type("'polygon'").describe('The geofence type.'),
          }),
        ),
      ).or(
        type({
          'definition?': type({
            'floor?': type({
              id: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The building ID'),
              'level?': type('number >= -999 & number <= 999').describe(
                'The floor of the geofence in integer format',
              ),
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The building name'),
            }).describe('The building associated with the geofence'),
            'location?': type({
              'address?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Address'),
              'country?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Country'),
              'position?': type({
                lat: type('number >= -90 & number <= 90').describe(
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                ),
                lng: type('number >= -180 & number <= 180').describe(
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                ),
              }).describe('Coordinates for visualization purposes'),
              'room?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The room ID'),
            }).describe('Details of the geofence location'),
          }).describe('An object that defines the area of a POI geofence.'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe(
              'A description of the area that the geofence encloses and the purpose of the geofence.',
            ),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('A human-readable name of the geofence.'),
          trainingStatus: type({
            'metadata?': type({
              'coordinate?': type({
                lat: type('number >= -90 & number <= 90').describe(
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                ),
                lng: type('number >= -180 & number <= 180').describe(
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                ),
              }).describe('Training data position'),
              'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                'Training data timestamp',
              ),
              'trackingId?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                ),
              usedWlanApCount: type('number').describe(
                'The number of WLAN access point used in training',
              ),
            }),
            trained: type('boolean').describe('True if the POI geofence is trained'),
          }),
          type: type("'poi'").describe('The geofence type.'),
        }),
      ),
      id: type('string.uuid').describe('Geofence ID'),
    }).describe('Response body contains a single geofence object'),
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
  .input(type({ geofenceId: type('string.uuid') }))
  .output(
    type({
      geofence: type(
        type(
          type({
            definition: type({
              center: type({
                lat: type('number >= -90 & number <= 90').describe(
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                ),
                lng: type('number >= -180 & number <= 180').describe(
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                ),
              }).describe('The coordinates of the center point of the circle.'),
              'floor?': type({
                id: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The building ID'),
                'level?': type('number >= -999 & number <= 999').describe(
                  'The floor of the geofence in integer format',
                ),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('The building name'),
              }).describe('The building associated with the geofence'),
              radius: type('number >= 0').describe('The radius of the circle in meters.'),
            }).describe('An object that defines the area of a circular geofence'),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A human-readable name of the geofence.'),
            type: type("'circle'").describe('The geofence type.'),
          }),
        ).or(
          type({
            definition: type({
              'floor?': type({
                id: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('The building ID'),
                'level?': type('number >= -999 & number <= 999').describe(
                  'The floor of the geofence in integer format',
                ),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('The building name'),
              }).describe('The building associated with the geofence'),
              points: type(
                type(
                  type({
                    lat: type('number >= -90 & number <= 90').describe(
                      'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    ),
                    lng: type('number >= -180 & number <= 180').describe(
                      'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    ),
                  }),
                ).array(),
              )
                .and(type('3 <= unknown[] <= 10'))
                .describe(
                  'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                ),
            }).describe('An object that defines the area of a polygonal geofence.'),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe(
                'A description of the area that the geofence encloses and the purpose of the geofence.',
              ),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('A human-readable name of the geofence.'),
            type: type("'polygon'").describe('The geofence type.'),
          }),
        ),
      ).or(
        type({
          'definition?': type({
            'floor?': type({
              id: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The building ID'),
              'level?': type('number >= -999 & number <= 999').describe(
                'The floor of the geofence in integer format',
              ),
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('The building name'),
            }).describe('The building associated with the geofence'),
            'location?': type({
              'address?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Address'),
              'country?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Country'),
              'position?': type({
                lat: type('number >= -90 & number <= 90').describe(
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                ),
                lng: type('number >= -180 & number <= 180').describe(
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                ),
              }).describe('Coordinates for visualization purposes'),
              'room?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                )
                .describe('The room ID'),
            }).describe('Details of the geofence location'),
          }).describe('An object that defines the area of a POI geofence.'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe(
              'A description of the area that the geofence encloses and the purpose of the geofence.',
            ),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('A human-readable name of the geofence.'),
          type: type("'poi'").describe('The geofence type.'),
        }),
      ),
      id: type('string.uuid').describe('Geofence ID'),
    }).describe('Response body contains a single geofence object'),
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
  .input(type({ geofenceId: type('string.uuid') }))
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
  .input(type({ geofenceId: type('string.uuid') }))
  .output(
    type({
      trainingStatus: type({
        'metadata?': type({
          'coordinate?': type({
            lat: type('number >= -90 & number <= 90').describe(
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
            ),
            lng: type('number >= -180 & number <= 180').describe(
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
            ),
          }).describe('Training data position'),
          'timestamp?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
            'Training data timestamp',
          ),
          'trackingId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          usedWlanApCount: type('number').describe(
            'The number of WLAN access point used in training',
          ),
        }),
        trained: type('boolean').describe('True if the POI geofence is trained'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
