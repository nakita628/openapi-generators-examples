import { os } from '@orpc/server'
import { type } from 'arktype'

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
              'description?': 'string',
              id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
              'name?': 'string',
              'range?': type({
                begin: type('number').describe('The lower threshold value.'),
                end: type('number').describe('The upper threshold value.'),
              }),
              'threshold?': type({ value: type('number').describe('Threshold value') }),
              type: type(
                "'attach' | 'battery' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration'",
              ).describe('The sensor type.'),
            }).describe('Response body contains a single sensor rule object'),
          ).array(),
        }),
      )
      .describe(
        'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
      ),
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
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
    }),
  )
  .output(
    type({
      id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      'message?': type('string').describe(
        'Set to `created` if the sensor rule creation was successful.',
      ),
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

export const getSensorsV3Health = os
  .route({
    method: 'GET',
    path: '/sensors/v3/health',
    tags: ['Sensors'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(type({ 'message?': type('string').describe('Health status') }))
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
    type('unknown').describe(
      'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
    ),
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
  .input(type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
  .output(
    type({
      'description?': 'string',
      id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      'name?': 'string',
      'range?': type({
        begin: type('number').describe('The lower threshold value.'),
        end: type('number').describe('The upper threshold value.'),
      }),
      'threshold?': type({ value: type('number').describe('Threshold value') }),
      type: type(
        "'attach' | 'battery' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration'",
      ).describe('The sensor type.'),
    }).describe('Response body contains a single sensor rule object'),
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
  .input(type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
  .output(
    type(
      type({
        'message?': type('string').describe(
          'The message text is "updated" if the sensor rule update was successful.',
        ),
      }),
    ).and(
      type({
        'description?': 'string',
        id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
        'name?': 'string',
        'range?': type({
          begin: type('number').describe('The lower threshold value.'),
          end: type('number').describe('The upper threshold value.'),
        }),
        'threshold?': type({ value: type('number').describe('Threshold value') }),
        type: type(
          "'attach' | 'battery' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration'",
        ).describe('The sensor type.'),
      }).describe('Response body contains a single sensor rule object'),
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
  .input(type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
