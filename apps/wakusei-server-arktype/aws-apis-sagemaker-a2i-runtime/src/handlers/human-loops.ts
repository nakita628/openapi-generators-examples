import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      HumanLoopName: type('string')
        .and(/^[a-z0-9](-*[a-z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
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
    type({
      HumanLoopName: type('string')
        .and(/^[a-z0-9](-*[a-z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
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
    type({
      HumanLoopName: type('string')
        .and(/^[a-z0-9](-*[a-z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the human loop.'),
      FlowDefinitionArn: type('string')
        .and(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
        ),
      HumanLoopInput: type({
        'InputContent?': type(InputContentSchema).and(
          type('unknown').describe(
            'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
          ),
        ),
      }).describe('An object containing the human loop input in JSON format.'),
      'DataAttributes?': type({
        'ContentClassifiers?': type(ContentClassifiersSchema).and(
          type('unknown').describe(
            '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
          ),
        ),
      }).describe(
        'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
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
    type({
      HumanLoopName: type('string')
        .and(/^[a-z0-9](-*[a-z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the human loop that you want to stop.'),
    }),
  )
  .output(StopHumanLoopResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
