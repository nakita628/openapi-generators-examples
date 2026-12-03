import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FragmentSelectorTypeSchema,
  ListFragmentsOutputSchema,
  TimestampRangeSchema,
} from '../components'

const t = initTRPC.create()

export const listFragmentsRouter = t.router({
  postListFragments: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          StreamName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'The name of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamARN</code> parameter.',
            ),
          ),
          StreamARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamName</code> parameter.',
            ),
          ),
          FragmentSelector: v.pipe(
            v.partial(
              v.object({
                FragmentSelectorType: v.intersect([
                  FragmentSelectorTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description('The origin of the timestamps to use (Server or Producer).'),
                  ),
                ]),
                TimestampRange: v.intersect([
                  TimestampRangeSchema,
                  v.pipe(v.any(), v.description('The range of timestamps to return.')),
                ]),
              }),
            ),
            v.description(
              '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Only fragments with a start timestamp greater than or equal to the given start time and less than or equal to the end time are returned. For example, if a stream contains fragments with the following start timestamps: </p> <ul> <li> <p>00:00:00</p> </li> <li> <p>00:00:02</p> </li> <li> <p>00:00:04</p> </li> <li> <p>00:00:06</p> </li> </ul> <p> A fragment selector range with a start time of 00:00:01 and end time of 00:00:04 would return the fragments with start times of 00:00:02 and 00:00:04. </p>',
            ),
          ),
        }),
      ),
    )
    .output(ListFragmentsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
