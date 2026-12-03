import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sensorsRouter = t.router({
  getSensorsV3: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSensorsV3: t.procedure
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
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            range: v.strictObject({
              begin: v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'A minimum battery sensor alarm threshold value. Must be less than end.',
                ),
              ),
              end: v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                ),
              ),
            }),
            type: v.pipe(v.literal('battery'), v.description('The sensor type.')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            range: v.strictObject({
              begin: v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'A minimum humidity sensor alarm threshold value. Must be less than end.',
                ),
              ),
              end: v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                ),
              ),
            }),
            type: v.pipe(v.literal('humidity'), v.description('The sensor type.')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            range: v.strictObject({
              begin: v.pipe(
                v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                v.description(
                  'A minimum pressure sensor alarm threshold value. Must be less than end.',
                ),
              ),
              end: v.pipe(
                v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                v.description(
                  'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                ),
              ),
            }),
            type: v.pipe(v.literal('pressure'), v.description('The sensor type.')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            range: v.strictObject({
              begin: v.pipe(
                v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                v.description(
                  'A minimum temperature sensor alarm threshold value. Must be less than end.',
                ),
              ),
              end: v.pipe(
                v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                v.description(
                  'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                ),
              ),
            }),
            type: v.pipe(v.literal('temperature'), v.description('The sensor type.')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            type: v.pipe(v.picklist(['attach', 'tamper']), v.description('The sensor type.')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            threshold: v.strictObject({
              value: v.pipe(
                v.pipe(v.number(), v.minValue(2), v.maxValue(100)),
                v.description('An acceleration sensor alarm threshold value.'),
              ),
            }),
            type: v.pipe(v.literal('acceleration'), v.description('The sensor type.')),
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
          v.description('Must be a valid UUIDv4.\n'),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('Set to `created` if the sensor rule creation was successful.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSensorsV3: t.procedure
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
  getSensorsV3Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSensorsV3Version: t.procedure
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
  getSensorsV3SensorRuleId: t.procedure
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
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSensorsV3SensorRuleId: t.procedure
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
        body: v.union([
          v.strictObject({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            range: v.strictObject({
              begin: v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'A minimum battery sensor alarm threshold value. Must be less than end.',
                ),
              ),
              end: v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                ),
              ),
            }),
            type: v.pipe(v.literal('battery'), v.description('The sensor type.')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            range: v.strictObject({
              begin: v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'A minimum humidity sensor alarm threshold value. Must be less than end.',
                ),
              ),
              end: v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                ),
              ),
            }),
            type: v.pipe(v.literal('humidity'), v.description('The sensor type.')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            range: v.strictObject({
              begin: v.pipe(
                v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                v.description(
                  'A minimum pressure sensor alarm threshold value. Must be less than end.',
                ),
              ),
              end: v.pipe(
                v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
                v.description(
                  'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                ),
              ),
            }),
            type: v.pipe(v.literal('pressure'), v.description('The sensor type.')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            range: v.strictObject({
              begin: v.pipe(
                v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                v.description(
                  'A minimum temperature sensor alarm threshold value. Must be less than end.',
                ),
              ),
              end: v.pipe(
                v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
                v.description(
                  'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                ),
              ),
            }),
            type: v.pipe(v.literal('temperature'), v.description('The sensor type.')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            type: v.pipe(v.picklist(['attach', 'tamper']), v.description('The sensor type.')),
          }),
          v.strictObject({
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Sensor rule description'),
              ),
            ),
            name: v.optional(
              v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
            ),
            threshold: v.strictObject({
              value: v.pipe(
                v.pipe(v.number(), v.minValue(2), v.maxValue(100)),
                v.description('An acceleration sensor alarm threshold value.'),
              ),
            }),
            type: v.pipe(v.literal('acceleration'), v.description('The sensor type.')),
          }),
        ]),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            message: v.pipe(
              v.string(),
              v.description(
                'The message text is "updated" if the sensor rule update was successful.',
              ),
            ),
          }),
        ),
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
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSensorsV3SensorRuleId: t.procedure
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
