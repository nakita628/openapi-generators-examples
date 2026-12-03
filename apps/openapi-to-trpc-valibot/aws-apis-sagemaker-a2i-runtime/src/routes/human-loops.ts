import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHumanLoopsHumanLoopName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHumanLoops: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHumanLoopsStop: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
