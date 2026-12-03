import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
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
    v.object({
      detectorModelName: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('The name of the detector model.'),
      ),
      detectorModelDefinition: v.pipe(
        v.partial(
          v.object({
            states: v.intersect([
              StatesSchema,
              v.pipe(v.any(), v.description('Information about the states of the detector.')),
            ]),
            initialStateName: v.intersect([
              StateNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The state that is entered at the creation of each detector (instance).',
                ),
              ),
            ]),
          }),
        ),
        v.description('Information that defines how a detector operates.'),
      ),
      detectorModelDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('A brief description of the detector model.'),
        ),
      ),
      key: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description(
            'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
          ),
        ),
      ),
      roleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description(
          'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description('Metadata that can be used to manage the detector model.'),
        ),
      ),
      evaluationMethod: v.optional(
        v.pipe(
          v.picklist(['BATCH', 'SERIAL']),
          v.description(
            'Information about the order in which events are evaluated and how actions are executed. ',
          ),
        ),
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
    v.object({
      detectorModelName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      version: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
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
    v.object({
      detectorModelName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      detectorModelDefinition: v.pipe(
        v.partial(
          v.object({
            states: v.intersect([
              StatesSchema,
              v.pipe(v.any(), v.description('Information about the states of the detector.')),
            ]),
            initialStateName: v.intersect([
              StateNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The state that is entered at the creation of each detector (instance).',
                ),
              ),
            ]),
          }),
        ),
        v.description('Information that defines how a detector operates.'),
      ),
      detectorModelDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('A brief description of the detector model.'),
        ),
      ),
      roleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description(
          'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        ),
      ),
      evaluationMethod: v.optional(
        v.pipe(
          v.picklist(['BATCH', 'SERIAL']),
          v.description(
            'Information about the order in which events are evaluated and how actions are executed. ',
          ),
        ),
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
    v.object({
      detectorModelName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      detectorModelName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ListDetectorModelVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
