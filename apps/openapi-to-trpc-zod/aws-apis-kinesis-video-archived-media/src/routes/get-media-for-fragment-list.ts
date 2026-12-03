import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FragmentNumberStringSchema, GetMediaForFragmentListOutputSchema } from '../components'

const t = initTRPC.create()

export const getMediaForFragmentListRouter = t.router({
  postGetMediaForFragmentList: t.procedure
    .input(
      z.object({
        StreamName: z
          .string()
          .regex(/[a-zA-Z0-9_.-]+/)
          .min(1)
          .max(256)
          .meta({
            description:
              'The name of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamARN</code> parameter.',
          })
          .exactOptional(),
        StreamARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the stream from which to retrieve fragment media. Specify either this parameter or the <code>StreamName</code> parameter.',
          })
          .exactOptional(),
        Fragments: z
          .array(FragmentNumberStringSchema)
          .min(1)
          .max(1000)
          .meta({
            description:
              'A list of the numbers of fragments for which to retrieve media. You retrieve these values with <a>ListFragments</a>.',
          }),
      }),
    )
    .output(GetMediaForFragmentListOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
