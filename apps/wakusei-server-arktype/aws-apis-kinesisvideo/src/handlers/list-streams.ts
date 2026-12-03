import { os } from '@orpc/server'
import { type } from 'arktype'
import { ComparisonOperatorSchema, ListStreamsOutputSchema, StreamNameSchema } from '../components'

export const postListStreams = os
  .route({
    method: 'POST',
    path: '/listStreams',
    description:
      'Returns an array of <code>StreamInfo</code> objects. Each object describes a stream. To retrieve only streams that satisfy a specific condition, you can specify a <code>StreamNameCondition</code>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'StreamNameCondition?': type({
        'ComparisonOperator?': type(ComparisonOperatorSchema).and(
          type('unknown').describe(
            'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
          ),
        ),
        'ComparisonValue?': type(StreamNameSchema).and(
          type('unknown').describe('A value to compare.'),
        ),
      }).describe(
        'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
      ),
    }),
  )
  .output(ListStreamsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
