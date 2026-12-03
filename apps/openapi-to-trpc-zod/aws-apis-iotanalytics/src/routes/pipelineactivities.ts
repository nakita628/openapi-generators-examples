import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddAttributesActivitySchema,
  ChannelActivitySchema,
  DatastoreActivitySchema,
  DeviceRegistryEnrichActivitySchema,
  DeviceShadowEnrichActivitySchema,
  FilterActivitySchema,
  LambdaActivitySchema,
  MathActivitySchema,
  MessagePayloadSchema,
  RemoveAttributesActivitySchema,
  RunPipelineActivityResponseSchema,
  SelectAttributesActivitySchema,
} from '../components'

const t = initTRPC.create()

export const pipelineactivitiesRouter = t.router({
  postPipelineactivitiesRun: t.procedure
    .input(
      z.object({
        pipelineActivity: z
          .object({
            channel: z
              .intersection(
                ChannelActivitySchema,
                z
                  .any()
                  .meta({ description: 'Determines the source of the messages to be processed.' }),
              )
              .exactOptional(),
            lambda: z
              .intersection(
                LambdaActivitySchema,
                z.any().meta({ description: 'Runs a Lambda function to modify the message.' }),
              )
              .exactOptional(),
            datastore: z
              .intersection(
                DatastoreActivitySchema,
                z
                  .any()
                  .meta({ description: 'Specifies where to store the processed message data.' }),
              )
              .exactOptional(),
            addAttributes: z
              .intersection(
                AddAttributesActivitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Adds other attributes based on existing attributes in the message.',
                  }),
              )
              .exactOptional(),
            removeAttributes: z
              .intersection(
                RemoveAttributesActivitySchema,
                z.any().meta({ description: 'Removes attributes from a message.' }),
              )
              .exactOptional(),
            selectAttributes: z
              .intersection(
                SelectAttributesActivitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Used to create a new message using only the specified attributes from the original message. ',
                  }),
              )
              .exactOptional(),
            filter: z
              .intersection(
                FilterActivitySchema,
                z.any().meta({ description: 'Filters a message based on its attributes.' }),
              )
              .exactOptional(),
            math: z
              .intersection(
                MathActivitySchema,
                z
                  .any()
                  .meta({
                    description:
                      "Computes an arithmetic expression using the message's attributes and adds it to the message.",
                  }),
              )
              .exactOptional(),
            deviceRegistryEnrich: z
              .intersection(
                DeviceRegistryEnrichActivitySchema,
                z
                  .any()
                  .meta({ description: 'Adds data from the IoT device registry to your message.' }),
              )
              .exactOptional(),
            deviceShadowEnrich: z
              .intersection(
                DeviceShadowEnrichActivitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Adds information from the IoT Device Shadow service to a message.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An activity that performs a transformation on a message.' }),
        payloads: z
          .array(MessagePayloadSchema)
          .min(1)
          .max(10)
          .meta({
            description: 'The sample message payloads on which the pipeline activity is run.',
          }),
      }),
    )
    .output(RunPipelineActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
