import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListStreamConsumersOutputSchema, StreamARNSchema, TimestampSchema } from '../components'

export const postXAmzTargetKinesis20131202ListStreamConsumers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.ListStreamConsumers',
    description:
      '<p>Lists the consumers registered to receive data from a stream using enhanced fan-out, and provides information about each consumer.</p> <p>This operation has a limit of 5 transactions per second per stream.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      StreamARN: v.intersect([
        StreamARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Kinesis data stream for which you want to list the registered consumers. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      StreamCreationTimestamp: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specify this input parameter to distinguish data streams that have the same name. For example, if you create a data stream and then delete it, and you later create another data stream with the same name, you can use this input parameter to specify which of the two streams you want to list the consumers for. </p> <p>You can't specify this parameter if you specify the NextToken parameter. </p>",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListStreamConsumersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
