import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRulesV4 = os
  .route({
    method: 'GET',
    path: '/rules/v4',
    tags: ['Rules'],
    summary: 'Gets all rules',
    description: 'Gets all rules definitions.',
    successDescription:
      'Response body contains an array of rule objects, `count` indicates the number of returned rules,\nand `pageToken` is the next page token if available.\n\nIf no rules are found, an object with an empty data array is returned.\n',
  })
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
      limit: v.optional(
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
    v.strictObject({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Number of items returned in the response'),
      ),
      items: v.array(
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
              geofenceId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Geofence ID'),
              ),
              name: v.optional(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
              ),
              threshold: v.partial(
                v.strictObject({
                  maxVolume: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                    v.description('A maximum volume of stock'),
                  ),
                  minVolume: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                    v.description('A minimum volume of stock'),
                  ),
                }),
              ),
              type: v.pipe(v.literal('stock'), v.description('The rule type')),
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
              threshold: v.partial(
                v.strictObject({
                  after: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                    v.description(
                      'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                    ),
                  ),
                  before: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                    v.description(
                      'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                    ),
                  ),
                }),
              ),
              type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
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
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('Maximum number of items as specified in request'),
      ),
      nextPageToken: v.optional(
        v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesV4 = os
  .route({
    method: 'POST',
    path: '/rules/v4',
    tags: ['Rules'],
    summary: 'Creates a rule',
    description:
      'Creates a rule of the specified rule `type` and with the defined `threshold`.\nAfter the rule has been created, it needs to be associated to a device to get activated.\n\nDetention rule\n---\nFor a rule of the `detention` type the threshold is defined as a duration in seconds.\nA `DETENTION_STARTED` event gets triggered when the device has remained\nstationary for longer than the threshold duration.\nA `DETENTION_ENDED` event will be generated when the device starts moving again.\n\nUtilization rule\n---\nFor a rule of the `utilization` type the threshold is defined as a duration in seconds.\nAn `UNUTILIZED` event will\nbe generated when the device has been stationary for longer than the threshold duration, \nand `UTILIZED` event gets triggered when the device starts moving again after having been stationary.\n\nDwelling rule\n---\nFor a rule of the `dwelling` type the threshold is defined as a duration in seconds.\nA `DWELLING_STARTED` event gets triggered when a dwelling time of the device\ninside any device-associated geofence exceeds the threshold duration.\nWhen the device exits the geofence, a `DWELLING_ENDED` event will be generated.\n\nOnline rule\n---\nFor a rule of the `online` type there is no threshold defined.\nA `TRUE_TO_FALSE` event gets triggered when the\ndevice is late for the planned ingestion schedule by more than 5 minutes.\nA `FALSE_TO_TRUE` event is generated when the device starts ingesting again after having been offline.\nThe planned ingestion schedule needs to be configured in the device `desired shadow`\n(the `desired.system.rate.sendMs` property).\n\nStock rule\n---\nFor a rule of the `stock` type the threshold is defined as `minVolume` and/or `maxVolume` values.\nWhen creating a stock rule, also a geofence ID needs to be specified.\nWhen the number of devices inside the specified geofence exceeds `maxVolume`, an `OVERSTOCK`\nevent will be generated. Similarly, when the number of devices inside the specified geofence\ngets below `minVolume`, an `UNDERSTOCK` event will be generated. When the number of\ndevices inside the specified geofence is between `minVolume` and `maxVolume`, a `NORMAL_VOLUME`\nevent will be generated. Note that the stock rule only gets triggered for devices that are associated\nto the specified geofence.\n\nShipment schedule rule\n---\nFor a rule of the `shipmentSchedule` type there are `before` and `after` deviation time thresholds \nfrom the planned shipment ETD/ETA.\nA `SHIPMENT_EARLY` event gets triggered when the shipment is ahead\nof schedule by the number of `before` seconds.\nA `SHIPMENT_DELAYED` event gets triggered when the shipment is behind\nschedule by the number of `after` seconds.\nA `SHIPMENT_ON_TIME` event gets triggered when the shipment is on time.\n\nWhen a rule has been successfully created, the response body will contain the created rule ID.\n',
    successStatus: 201,
    successDescription: 'Created\n\nThe rule was successfully created.\n',
  })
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
    }),
  )
  .output(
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesV4 = os
  .route({
    method: 'DELETE',
    path: '/rules/v4',
    tags: ['Rules'],
    summary: 'Deletes all rules',
    description:
      'Deletes all rules of the project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
    successStatus: 204,
    successDescription:
      'Successful (no content)\n\nAll rule definitions were successfully deleted.\n',
  })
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesV4Health = os
  .route({
    method: 'GET',
    path: '/rules/v4/health',
    tags: ['Rules'],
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

export const getRulesV4Version = os
  .route({
    method: 'GET',
    path: '/rules/v4/version',
    tags: ['Rules'],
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

export const getRulesV4RuleId = os
  .route({
    method: 'GET',
    path: '/rules/v4/{ruleId}',
    tags: ['Rules'],
    summary: 'Gets a single rule',
    description: 'Gets details of a single rule identified by the `ruleId`.\n',
    successDescription: 'Response body contains a single rule object.\n',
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
    }),
  )
  .output(
    v.object({
      rule: v.union([
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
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
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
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
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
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
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          geofenceId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID'),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              maxVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A maximum volume of stock'),
              ),
              minVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A minimum volume of stock'),
              ),
            }),
          ),
          type: v.pipe(v.literal('stock'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          type: v.pipe(v.literal('online'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              after: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                ),
              ),
              before: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                ),
              ),
            }),
          ),
          type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRulesV4RuleId = os
  .route({
    method: 'PUT',
    path: '/rules/v4/{ruleId}',
    tags: ['Rules'],
    summary: 'Updates a single rule',
    description:
      'Updates the name, description and threshold of the rule `ruleId`. \nThe rule type cannot be updated.\nIf some of the these properties are not provided in the request body, their values\nwill be set to null.\n\nIf the rule has been updated successfully, the response will contain the updated rule details.\n',
    successDescription: 'Successful\n\nThe rule was updated.\n',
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
    }),
  )
  .output(
    v.object({
      rule: v.union([
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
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
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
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
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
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
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          geofenceId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID'),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              maxVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A maximum volume of stock'),
              ),
              minVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A minimum volume of stock'),
              ),
            }),
          ),
          type: v.pipe(v.literal('stock'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          type: v.pipe(v.literal('online'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              after: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                ),
              ),
              before: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                ),
              ),
            }),
          ),
          type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesV4RuleId = os
  .route({
    method: 'DELETE',
    path: '/rules/v4/{ruleId}',
    tags: ['Rules'],
    summary: 'Deletes a rule',
    description: 'Deletes a rule identified by the `ruleId`.\n',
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
