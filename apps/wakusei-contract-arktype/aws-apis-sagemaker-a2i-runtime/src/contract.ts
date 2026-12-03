import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ContentClassifiersSchema,
  DeleteHumanLoopResponseSchema,
  DescribeHumanLoopResponseSchema,
  InputContentSchema,
  ListHumanLoopsResponseSchema,
  StartHumanLoopResponseSchema,
  StopHumanLoopResponseSchema,
} from './components'

export const contract = {
  getHumanLoopsHumanLoopName: oc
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
    .output(DescribeHumanLoopResponseSchema),
  deleteHumanLoopsHumanLoopName: oc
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
    .output(DeleteHumanLoopResponseSchema),
  getHumanLoopsFlowDefinitionArn: oc
    .route({
      method: 'GET',
      path: '/human-loops#FlowDefinitionArn',
      description:
        'Returns information about human loops, given the specified parameters. If a human loop was deleted, it will not be included.',
      successDescription: 'Success',
    })
    .input(
      type({
        'CreationTimeAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'CreationTimeBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        FlowDefinitionArn: type('string')
          .and(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'SortOrder?': type("'Ascending' | 'Descending'"),
        'NextToken?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    )
    .output(ListHumanLoopsResponseSchema),
  postHumanLoops: oc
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
    .output(StartHumanLoopResponseSchema),
  postHumanLoopsStop: oc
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
    .output(StopHumanLoopResponseSchema),
}
