import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ComparisonOperatorSchema, ListStreamsOutputSchema, StreamNameSchema } from '../components'

const t = initTRPC.create()

export const listStreamsRouter = t.router({
  postListStreams: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          StreamNameCondition: v.pipe(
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
        }),
      ),
    )
    .output(ListStreamsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
