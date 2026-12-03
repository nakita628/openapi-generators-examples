import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesV4: t.procedure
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
        limit: z.int().min(1).max(100).default(100).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesV4: t.procedure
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
      }),
    )
    .output(z.object({ ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesV4: t.procedure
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
  getRulesV4Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesV4Version: t.procedure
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
  getRulesV4RuleId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesV4RuleId: t.procedure
    .input(
      z.object({
        ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
        body: z.xor([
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
      }),
    )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesV4RuleId: t.procedure
    .input(z.object({ ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
