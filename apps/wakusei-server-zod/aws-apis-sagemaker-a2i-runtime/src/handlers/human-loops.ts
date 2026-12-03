import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ContentClassifiersSchema,
  DeleteHumanLoopResponseSchema,
  DescribeHumanLoopResponseSchema,
  InputContentSchema,
  StartHumanLoopResponseSchema,
  StopHumanLoopResponseSchema,
} from '../components'

export const getHumanLoopsHumanLoopName = os
  .route({
    method: 'GET',
    path: '/human-loops/{HumanLoopName}',
    description:
      'Returns information about the specified human loop. If the human loop was deleted, this operation will return a <code>ResourceNotFoundException</code> error. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteHumanLoopsHumanLoopName = os
  .route({
    method: 'DELETE',
    path: '/human-loops/{HumanLoopName}',
    description:
      '<p>Deletes the specified human loop for a flow definition.</p> <p>If the human loop was deleted, this operation will return a <code>ResourceNotFoundException</code>. </p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHumanLoops = os
  .route({
    method: 'POST',
    path: '/human-loops',
    description: 'Starts a human loop, provided that at least one activation condition is met.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHumanLoopsStop = os
  .route({
    method: 'POST',
    path: '/human-loops/stop',
    description: 'Stops the specified human loop.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
