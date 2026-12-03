import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ContentClassifiersSchema,
  DeleteHumanLoopResponseSchema,
  DescribeHumanLoopResponseSchema,
  InputContentSchema,
  StartHumanLoopResponseSchema,
  StopHumanLoopResponseSchema,
} from '../components'

const t = initTRPC.create()

export const humanLoopsRouter = t.router({
  getHumanLoopsHumanLoopName: t.procedure
    .input(
      z.object({
        HumanLoopName: z
          .string()
          .regex(/^[a-z0-9](-*[a-z0-9])*$/)
          .min(1)
          .max(63),
      }),
    )
    .output(DescribeHumanLoopResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHumanLoopsHumanLoopName: t.procedure
    .input(
      z.object({
        HumanLoopName: z
          .string()
          .regex(/^[a-z0-9](-*[a-z0-9])*$/)
          .min(1)
          .max(63),
      }),
    )
    .output(DeleteHumanLoopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHumanLoops: t.procedure
    .input(
      z.object({
        HumanLoopName: z
          .string()
          .regex(/^[a-z0-9](-*[a-z0-9])*$/)
          .min(1)
          .max(63)
          .meta({ description: 'The name of the human loop.' }),
        FlowDefinitionArn: z
          .string()
          .regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
          .max(1024)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
          }),
        HumanLoopInput: z
          .object({
            InputContent: z
              .intersection(
                InputContentSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object containing the human loop input in JSON format.' }),
        DataAttributes: z
          .object({
            ContentClassifiers: z
              .intersection(
                ContentClassifiersSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
          })
          .exactOptional(),
      }),
    )
    .output(StartHumanLoopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHumanLoopsStop: t.procedure
    .input(
      z.object({
        HumanLoopName: z
          .string()
          .regex(/^[a-z0-9](-*[a-z0-9])*$/)
          .min(1)
          .max(63)
          .meta({ description: 'The name of the human loop that you want to stop.' }),
      }),
    )
    .output(StopHumanLoopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
