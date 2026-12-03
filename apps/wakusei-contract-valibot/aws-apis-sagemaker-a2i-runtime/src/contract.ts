import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        HumanLoopName: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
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
      v.object({
        HumanLoopName: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9](-*[a-z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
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
      v.object({
        CreationTimeAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        CreationTimeBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        FlowDefinitionArn: v.pipe(
          v.string(),
          v.regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/),
          v.maxCodePoints(1024),
        ),
        SortOrder: v.optional(v.picklist(['Ascending', 'Descending'])),
        NextToken: v.optional(v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(8192))),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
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
    .output(StartHumanLoopResponseSchema),
  postHumanLoopsStop: oc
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
    .output(StopHumanLoopResponseSchema),
}
