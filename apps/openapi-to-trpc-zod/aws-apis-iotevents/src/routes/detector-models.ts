import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const detectorModelsRouter = t.router({
  getDetectorModels: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListDetectorModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorModels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorModelsDetectorModelName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorModelsDetectorModelName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorModelsDetectorModelName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorModelsDetectorModelNameVersions: t.procedure
    .input(
      z.object({
        detectorModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListDetectorModelVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
