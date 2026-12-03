import { os } from '@orpc/server'
import * as z from 'zod'

export const getSensorsV3 = os
  .route({
    method: 'GET',
    path: '/sensors/v3',
    tags: ['Sensors'],
    summary: 'Gets all sensor rules',
    description: 'Gets all sensor rules definitions.',
    successDescription:
      'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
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
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSensorsV3 = os
  .route({
    method: 'POST',
    path: '/sensors/v3',
    tags: ['Sensors'],
    summary: 'Creates a sensor rule',
    description:
      'Creates a sensor rule of the specified rule type.\nAfter the sensor rule has been created, it needs to be associated to a device to get activated.\n\nFor a sensor rule of the battery, humidity, pressure and temperature type, a `range` parameter needs \nto be specified, defining both upper and lower thresholds for the sensor readings. \nWhen the device ingests data, the reported sensor reading is compared to the defined range \nand in case in or out of range transition has taken place, an event gets triggered.\n\nFor a sensor rule of the acceleration type, a `threshold` parameter needs \nto be specified, defining the acceleration threshold value.\nEvery time the device reports its accelerometer sensor reading being above the threshold, \nan event gets triggered.\n\nFor a sensor rule of the attach and tamper types, no additional parameters\nneed to be specified.\nThe attach sensor detects whether the device is attached to some object (for example to an \nasset).\nThe tamper sensor detects whether the device cover is open or closed. When the cover is open,\nthe device is considered to be tampered with.\nEvery time the device reports getting attached, detached, tampered with or left with the \ncover closed (that is, not tampered with), an event gets triggered.\n\nWhen a sensor rule has been successfully created, the response body will contain the created rule ID.\n',
    successStatus: 201,
    successDescription: 'Created\n\nThe sensor rule was successfully created.\n',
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
  .output(
    z.object({
      id: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
      message: z
        .string()
        .meta({ description: 'Set to `created` if the sensor rule creation was successful.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSensorsV3 = os
  .route({
    method: 'DELETE',
    path: '/sensors/v3',
    tags: ['Sensors'],
    summary: 'Deletes all sensor rules',
    description:
      'Deletes all sensor rules of a project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)\n\nAll sensor rules were successfully deleted.\n',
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

export const getSensorsV3Health = os
  .route({
    method: 'GET',
    path: '/sensors/v3/health',
    tags: ['Sensors'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSensorsV3Version = os
  .route({
    method: 'GET',
    path: '/sensors/v3/version',
    tags: ['Sensors'],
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

export const getSensorsV3SensorRuleId = os
  .route({
    method: 'GET',
    path: '/sensors/v3/{sensorRuleId}',
    tags: ['Sensors'],
    summary: 'Gets a single sensor rule',
    description: 'Gets details of a single sensor rule identified by the `sensorRuleId`.\n',
    successDescription: 'Response body contains a single sensor rule object.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSensorsV3SensorRuleId = os
  .route({
    method: 'PUT',
    path: '/sensors/v3/{sensorRuleId}',
    tags: ['Sensors'],
    summary: 'Updates a single sensor rule',
    description:
      'Updates the sensor rule `sensorRuleId` name, description and range or threshold.\nThe sensor rule type cannot be updated.\nIf some of the these properties are not provided in the request body, their values\nwill be set to null.\nIf the sensor rule has been updated successfully, the response will contain the updated rule details.\n',
    successDescription: 'Successful\n\nThe sensor rule was updated.\n',
  })
  .input(z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
  .output(
    z.intersection(
      z.object({
        message: z
          .string()
          .meta({
            description: 'The message text is "updated" if the sensor rule update was successful.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSensorsV3SensorRuleId = os
  .route({
    method: 'DELETE',
    path: '/sensors/v3/{sensorRuleId}',
    tags: ['Sensors'],
    summary: 'Deletes a sensor rule',
    description: 'Deletes a sensor rule identified by the `sensorRuleId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
