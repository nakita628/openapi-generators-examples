import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClipFragmentSelectorTypeSchema,
  ClipTimestampRangeSchema,
  GetClipOutputSchema,
} from '../components'

const t = initTRPC.create()

export const getClipRouter = t.router({
  postGetClip: t.procedure
    .input(
      v.object({
        StreamName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              '<p>The name of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
            ),
          ),
        ),
        StreamARN: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the stream for which to retrieve the media clip. </p> <p>You must specify either the StreamName or the StreamARN. </p>',
            ),
          ),
        ),
        ClipFragmentSelector: v.pipe(
          v.partial(
            v.object({
              FragmentSelectorType: v.intersect([
                ClipFragmentSelectorTypeSchema,
                v.pipe(
                  v.any(),
                  v.description('The origin of the timestamps to use (Server or Producer).'),
                ),
              ]),
              TimestampRange: v.intersect([
                ClipTimestampRangeSchema,
                v.pipe(v.any(), v.description('The range of timestamps to return.')),
              ]),
            }),
          ),
          v.description(
            '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Fragments that have duplicate producer timestamps are deduplicated. This means that if producers are producing a stream of fragments with producer timestamps that are approximately equal to the true clock time, the clip will contain all of the fragments within the requested timestamp range. If some fragments are ingested within the same time range and very different points in time, only the oldest ingested collection of fragments are returned.</p>',
          ),
        ),
      }),
    )
    .output(GetClipOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
