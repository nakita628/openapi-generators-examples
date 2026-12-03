import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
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
    z.object({
      detectorModelName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the detector model.' }),
      detectorModelDefinition: z
        .object({
          states: z
            .intersection(
              StatesSchema,
              z.any().meta({ description: 'Information about the states of the detector.' }),
            )
            .exactOptional(),
          initialStateName: z
            .intersection(
              StateNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The state that is entered at the creation of each detector (instance).',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information that defines how a detector operates.' }),
      detectorModelDescription: z
        .string()
        .max(128)
        .meta({ description: 'A brief description of the detector model.' })
        .exactOptional(),
      key: z
        .string()
        .regex(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
        .min(1)
        .max(128)
        .meta({
          description:
            'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
        })
        .exactOptional(),
      roleArn: z
        .string()
        .min(1)
        .max(2048)
        .meta({
          description:
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        }),
      tags: z
        .array(TagSchema)
        .meta({ description: 'Metadata that can be used to manage the detector model.' })
        .exactOptional(),
      evaluationMethod: z
        .enum(['BATCH', 'SERIAL'])
        .meta({
          description:
            'Information about the order in which events are evaluated and how actions are executed. ',
        })
        .exactOptional(),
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
    z.object({
      detectorModelName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(128),
      version: z.string().min(1).max(128).exactOptional(),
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
    z.object({
      detectorModelName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(128),
      detectorModelDefinition: z
        .object({
          states: z
            .intersection(
              StatesSchema,
              z.any().meta({ description: 'Information about the states of the detector.' }),
            )
            .exactOptional(),
          initialStateName: z
            .intersection(
              StateNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The state that is entered at the creation of each detector (instance).',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information that defines how a detector operates.' }),
      detectorModelDescription: z
        .string()
        .max(128)
        .meta({ description: 'A brief description of the detector model.' })
        .exactOptional(),
      roleArn: z
        .string()
        .min(1)
        .max(2048)
        .meta({
          description:
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
        }),
      evaluationMethod: z
        .enum(['BATCH', 'SERIAL'])
        .meta({
          description:
            'Information about the order in which events are evaluated and how actions are executed. ',
        })
        .exactOptional(),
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
    z.object({
      detectorModelName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(128),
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
    z.object({
      detectorModelName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(128),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListDetectorModelVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
