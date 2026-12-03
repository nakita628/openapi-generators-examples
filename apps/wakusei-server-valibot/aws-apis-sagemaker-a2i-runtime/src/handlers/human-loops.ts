import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      HumanLoopName: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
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
    v.object({
      HumanLoopName: v.pipe(
        v.string(),
        v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
        v.minCodePoints(1),
        v.maxCodePoints(63),
      ),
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
    v.object({
      HumanLoopName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description('The name of the human loop.'),
      ),
      FlowDefinitionArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/),
          v.maxCodePoints(1024),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
        ),
      ),
      HumanLoopInput: v.pipe(
        v.partial(
          v.object({
            InputContent: v.intersect([
              InputContentSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
                ),
              ),
            ]),
          }),
        ),
        v.description('An object containing the human loop input in JSON format.'),
      ),
      DataAttributes: v.optional(
        v.pipe(
          v.partial(
            v.object({
              ContentClassifiers: v.intersect([
                ContentClassifiersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
          ),
        ),
      ),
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
    v.object({
      HumanLoopName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description('The name of the human loop that you want to stop.'),
      ),
    }),
  )
  .output(StopHumanLoopResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
