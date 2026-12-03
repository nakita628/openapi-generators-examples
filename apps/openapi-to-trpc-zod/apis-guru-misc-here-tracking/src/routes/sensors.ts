import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sensorsRouter = t.router({
  getSensorsV3: t.procedure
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
        count: z.int().min(1).max(100).default(100).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSensorsV3: t.procedure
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
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            range: z.strictObject({
              begin: z
                .number()
                .min(0)
                .max(100)
                .meta({
                  description:
                    'A minimum battery sensor alarm threshold value. Must be less than end.',
                }),
              end: z
                .number()
                .min(0)
                .max(100)
                .meta({
                  description:
                    'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                }),
            }),
            type: z.literal('battery').meta({ description: 'The sensor type.' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            range: z.strictObject({
              begin: z
                .number()
                .min(0)
                .max(100)
                .meta({
                  description:
                    'A minimum humidity sensor alarm threshold value. Must be less than end.',
                }),
              end: z
                .number()
                .min(0)
                .max(100)
                .meta({
                  description:
                    'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                }),
            }),
            type: z.literal('humidity').meta({ description: 'The sensor type.' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            range: z.strictObject({
              begin: z
                .number()
                .min(300)
                .max(1500)
                .meta({
                  description:
                    'A minimum pressure sensor alarm threshold value. Must be less than end.',
                }),
              end: z
                .number()
                .min(300)
                .max(1500)
                .meta({
                  description:
                    'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                }),
            }),
            type: z.literal('pressure').meta({ description: 'The sensor type.' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            range: z.strictObject({
              begin: z
                .number()
                .min(-70)
                .max(100)
                .meta({
                  description:
                    'A minimum temperature sensor alarm threshold value. Must be less than end.',
                }),
              end: z
                .number()
                .min(-70)
                .max(100)
                .meta({
                  description:
                    'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                }),
            }),
            type: z.literal('temperature').meta({ description: 'The sensor type.' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            type: z.enum(['attach', 'tamper']).meta({ description: 'The sensor type.' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            threshold: z.strictObject({
              value: z
                .number()
                .min(2)
                .max(100)
                .meta({ description: 'An acceleration sensor alarm threshold value.' }),
            }),
            type: z.literal('acceleration').meta({ description: 'The sensor type.' }),
          }),
        ]),
      }),
    )
    .output(
      z.object({
        id: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
        message: z
          .string()
          .meta({ description: 'Set to `created` if the sensor rule creation was successful.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSensorsV3: t.procedure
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
  getSensorsV3Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSensorsV3Version: t.procedure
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
  getSensorsV3SensorRuleId: t.procedure
    .input(z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
    .output(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSensorsV3SensorRuleId: t.procedure
    .input(
      z.object({
        sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
        body: z.xor([
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            range: z.strictObject({
              begin: z
                .number()
                .min(0)
                .max(100)
                .meta({
                  description:
                    'A minimum battery sensor alarm threshold value. Must be less than end.',
                }),
              end: z
                .number()
                .min(0)
                .max(100)
                .meta({
                  description:
                    'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                }),
            }),
            type: z.literal('battery').meta({ description: 'The sensor type.' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            range: z.strictObject({
              begin: z
                .number()
                .min(0)
                .max(100)
                .meta({
                  description:
                    'A minimum humidity sensor alarm threshold value. Must be less than end.',
                }),
              end: z
                .number()
                .min(0)
                .max(100)
                .meta({
                  description:
                    'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                }),
            }),
            type: z.literal('humidity').meta({ description: 'The sensor type.' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            range: z.strictObject({
              begin: z
                .number()
                .min(300)
                .max(1500)
                .meta({
                  description:
                    'A minimum pressure sensor alarm threshold value. Must be less than end.',
                }),
              end: z
                .number()
                .min(300)
                .max(1500)
                .meta({
                  description:
                    'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                }),
            }),
            type: z.literal('pressure').meta({ description: 'The sensor type.' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            range: z.strictObject({
              begin: z
                .number()
                .min(-70)
                .max(100)
                .meta({
                  description:
                    'A minimum temperature sensor alarm threshold value. Must be less than end.',
                }),
              end: z
                .number()
                .min(-70)
                .max(100)
                .meta({
                  description:
                    'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                }),
            }),
            type: z.literal('temperature').meta({ description: 'The sensor type.' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            type: z.enum(['attach', 'tamper']).meta({ description: 'The sensor type.' }),
          }),
          z.strictObject({
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Sensor rule description' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
            threshold: z.strictObject({
              value: z
                .number()
                .min(2)
                .max(100)
                .meta({ description: 'An acceleration sensor alarm threshold value.' }),
            }),
            type: z.literal('acceleration').meta({ description: 'The sensor type.' }),
          }),
        ]),
      }),
    )
    .output(
      z.intersection(
        z.object({
          message: z
            .string()
            .meta({
              description:
                'The message text is "updated" if the sensor rule update was successful.',
            })
            .exactOptional(),
        }),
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSensorsV3SensorRuleId: t.procedure
    .input(z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
