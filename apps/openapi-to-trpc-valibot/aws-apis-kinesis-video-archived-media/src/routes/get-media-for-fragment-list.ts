import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FragmentNumberStringSchema, GetMediaForFragmentListOutputSchema } from '../components'

const t = initTRPC.create()

export const getMediaForFragmentListRouter = t.router({
  postGetMediaForFragmentList: t.procedure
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
              'The name of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamARN</code> parameter.',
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
              'The Amazon Resource Name (ARN) of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamName</code> parameter.',
            ),
          ),
        ),
        Fragments: v.pipe(
          v.pipe(v.array(FragmentNumberStringSchema), v.minLength(1), v.maxLength(1000)),
          v.description(
            'A list of the numbers of fragments for which to retrieve media. You retrieve these values with <a>ListFragments</a>.',
          ),
        ),
      }),
    )
    .output(GetMediaForFragmentListOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
