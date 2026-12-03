import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      StreamNameCondition: z
        .object({
          ComparisonOperator: z
            .intersection(
              ComparisonOperatorSchema,
              z
                .any()
                .meta({
                  description:
                    'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
                }),
            )
            .exactOptional(),
          ComparisonValue: z
            .intersection(StreamNameSchema, z.any().meta({ description: 'A value to compare.' }))
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
        })
        .exactOptional(),
    }),
  )
  .output(ListStreamsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
