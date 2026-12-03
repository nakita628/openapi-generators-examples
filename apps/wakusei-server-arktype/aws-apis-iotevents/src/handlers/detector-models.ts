import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateDetectorModelResponseSchema,
  DeleteDetectorModelResponseSchema,
  DescribeDetectorModelResponseSchema,
  ListDetectorModelVersionsResponseSchema,
  ListDetectorModelsResponseSchema,
  StateNameSchema,
  StatesSchema,
  TagSchema,
  UpdateDetectorModelResponseSchema,
} from '../components'

export const getDetectorModels = os
  .route({
    method: 'GET',
    path: '/detector-models',
    description:
      'Lists the detector models you have created. Only the metadata associated with each detector model is returned.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListDetectorModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDetectorModels = os
  .route({
    method: 'POST',
    path: '/detector-models',
    description: 'Creates a detector model.',
    successDescription: 'Success',
  })
  .input(
    type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the detector model.'),
      detectorModelDefinition: type({
        'states?': type(StatesSchema).and(
          type('unknown').describe('Information about the states of the detector.'),
        ),
        'initialStateName?': type(StateNameSchema).and(
          type('unknown').describe(
            'The state that is entered at the creation of each detector (instance).',
          ),
        ),
      }).describe('Information that defines how a detector operates.'),
      'detectorModelDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('A brief description of the detector model.'),
      'key?': type('string')
        .and(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
        ),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata that can be used to manage the detector model.'),
      'evaluationMethod?': type("'BATCH' | 'SERIAL'").describe(
        'Information about the order in which events are evaluated and how actions are executed. ',
      ),
    }),
  )
  .output(CreateDetectorModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectorModelsDetectorModelName = os
  .route({
    method: 'GET',
    path: '/detector-models/{detectorModelName}',
    description:
      'Describes a detector model. If the <code>version</code> parameter is not specified, information about the latest version is returned.',
    successDescription: 'Success',
  })
  .input(
    type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DescribeDetectorModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDetectorModelsDetectorModelName = os
  .route({
    method: 'POST',
    path: '/detector-models/{detectorModelName}',
    description:
      'Updates a detector model. Detectors (instances) spawned by the previous version are deleted and then re-created as new inputs arrive.',
    successDescription: 'Success',
  })
  .input(
    type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      detectorModelDefinition: type({
        'states?': type(StatesSchema).and(
          type('unknown').describe('Information about the states of the detector.'),
        ),
        'initialStateName?': type(StateNameSchema).and(
          type('unknown').describe(
            'The state that is entered at the creation of each detector (instance).',
          ),
        ),
      }).describe('Information that defines how a detector operates.'),
      'detectorModelDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('A brief description of the detector model.'),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        ),
      'evaluationMethod?': type("'BATCH' | 'SERIAL'").describe(
        'Information about the order in which events are evaluated and how actions are executed. ',
      ),
    }),
  )
  .output(UpdateDetectorModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDetectorModelsDetectorModelName = os
  .route({
    method: 'DELETE',
    path: '/detector-models/{detectorModelName}',
    description:
      'Deletes a detector model. Any active instances of the detector model are also deleted.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DeleteDetectorModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectorModelsDetectorModelNameVersions = os
  .route({
    method: 'GET',
    path: '/detector-models/{detectorModelName}/versions',
    description:
      'Lists all the versions of a detector model. Only the metadata associated with each detector model version is returned.',
    successDescription: 'Success',
  })
  .input(
    type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListDetectorModelVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
