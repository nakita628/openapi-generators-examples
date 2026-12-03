import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      StreamNameCondition: v.optional(
        v.pipe(
          v.partial(
            v.object({
              ComparisonOperator: v.intersect([
                ComparisonOperatorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
                  ),
                ),
              ]),
              ComparisonValue: v.intersect([
                StreamNameSchema,
                v.pipe(v.any(), v.description('A value to compare.')),
              ]),
            }),
          ),
          v.description(
            'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
          ),
        ),
      ),
    }),
  )
  .output(ListStreamsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
