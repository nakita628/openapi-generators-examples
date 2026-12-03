import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteStreamRouter = t.router({
  postDeleteStream: t.procedure
    .input(
      v.object({
        StreamARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The Amazon Resource Name (ARN) of the stream that you want to delete. '),
        ),
        CurrentVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              '<p>Optional: The version of the stream that you want to delete. </p> <p>Specify the version as a safeguard to ensure that your are deleting the correct stream. To get the stream version, use the <code>DescribeStream</code> API.</p> <p>If not specified, only the <code>CreationTime</code> is checked before deleting the stream.</p>',
            ),
          ),
        ),
      }),
    )
    .output(DeleteStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
