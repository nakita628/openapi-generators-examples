import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FragmentSelectorTypeSchema,
  ListFragmentsOutputSchema,
  TimestampRangeSchema,
} from '../components'

const t = initTRPC.create()

export const listFragmentsRouter = t.router({
  postListFragments: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StreamName: z
          .string()
          .regex(/[a-zA-Z0-9_.-]+/)
          .min(1)
          .max(256)
          .meta({
            description:
              'The name of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamARN</code> parameter.',
          })
          .exactOptional(),
        StreamARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamName</code> parameter.',
          })
          .exactOptional(),
        FragmentSelector: z
          .object({
            FragmentSelectorType: z
              .intersection(
                FragmentSelectorTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The origin of the timestamps to use (Server or Producer).',
                  }),
              )
              .exactOptional(),
            TimestampRange: z
              .intersection(
                TimestampRangeSchema,
                z.any().meta({ description: 'The range of timestamps to return.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Only fragments with a start timestamp greater than or equal to the given start time and less than or equal to the end time are returned. For example, if a stream contains fragments with the following start timestamps: </p> <ul> <li> <p>00:00:00</p> </li> <li> <p>00:00:02</p> </li> <li> <p>00:00:04</p> </li> <li> <p>00:00:06</p> </li> </ul> <p> A fragment selector range with a start time of 00:00:01 and end time of 00:00:04 would return the fragments with start times of 00:00:02 and 00:00:04. </p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListFragmentsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
