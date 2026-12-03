import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesV4: t.procedure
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesV4: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesV4: t.procedure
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
  getRulesV4Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesV4Version: t.procedure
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
  getRulesV4RuleId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesV4RuleId: t.procedure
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
        body: v.union([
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesV4RuleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
