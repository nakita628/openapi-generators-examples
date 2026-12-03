import { os } from '@orpc/server'
import * as z from 'zod'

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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      count: z
        .int()
        .min(0)
        .max(100)
        .meta({ description: 'Number of items returned in the response' }),
      items: z.array(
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
              geofenceId: z.uuid().meta({ description: 'Geofence ID' }),
              name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
              threshold: z.strictObject({
                maxVolume: z
                  .int()
                  .min(0)
                  .meta({ description: 'A maximum volume of stock' })
                  .exactOptional(),
                minVolume: z
                  .int()
                  .min(0)
                  .meta({ description: 'A minimum volume of stock' })
                  .exactOptional(),
              }),
              type: z.literal('stock').meta({ description: 'The rule type' }),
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
            z.strictObject({
              description: z
                .string()
                .max(1000)
                .meta({ description: 'Rule description' })
                .exactOptional(),
              name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
              threshold: z.strictObject({
                after: z
                  .int()
                  .min(0)
                  .max(2147483647)
                  .meta({
                    description:
                      'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                  })
                  .exactOptional(),
                before: z
                  .int()
                  .min(0)
                  .max(2147483647)
                  .meta({
                    description:
                      'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                  })
                  .exactOptional(),
              }),
              type: z.literal('shipmentSchedule').meta({ description: 'The rule type' }),
            }),
          ]),
          ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
        }),
      ),
      limit: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'Maximum number of items as specified in request' }),
      nextPageToken: z
        .string()
        .meta({ description: 'Token to fetch the next page (if exists)' })
        .exactOptional(),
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
  .output(z.object({ ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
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

export const getRulesV4Health = os
  .route({
    method: 'GET',
    path: '/rules/v4/health',
    tags: ['Rules'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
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
    z
      .any()
      .meta({
        description:
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      }),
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
  .input(z.object({ ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
  .output(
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
          geofenceId: z.uuid().meta({ description: 'Geofence ID' }),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z.strictObject({
            maxVolume: z
              .int()
              .min(0)
              .meta({ description: 'A maximum volume of stock' })
              .exactOptional(),
            minVolume: z
              .int()
              .min(0)
              .meta({ description: 'A minimum volume of stock' })
              .exactOptional(),
          }),
          type: z.literal('stock').meta({ description: 'The rule type' }),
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
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z.strictObject({
            after: z
              .int()
              .min(0)
              .max(2147483647)
              .meta({
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              })
              .exactOptional(),
            before: z
              .int()
              .min(0)
              .max(2147483647)
              .meta({
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              })
              .exactOptional(),
          }),
          type: z.literal('shipmentSchedule').meta({ description: 'The rule type' }),
        }),
      ]),
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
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
  .input(z.object({ ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
  .output(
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
          geofenceId: z.uuid().meta({ description: 'Geofence ID' }),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z.strictObject({
            maxVolume: z
              .int()
              .min(0)
              .meta({ description: 'A maximum volume of stock' })
              .exactOptional(),
            minVolume: z
              .int()
              .min(0)
              .meta({ description: 'A minimum volume of stock' })
              .exactOptional(),
          }),
          type: z.literal('stock').meta({ description: 'The rule type' }),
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
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z.strictObject({
            after: z
              .int()
              .min(0)
              .max(2147483647)
              .meta({
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              })
              .exactOptional(),
            before: z
              .int()
              .min(0)
              .max(2147483647)
              .meta({
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              })
              .exactOptional(),
          }),
          type: z.literal('shipmentSchedule').meta({ description: 'The rule type' }),
        }),
      ]),
      ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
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
  .input(z.object({ ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
