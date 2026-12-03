import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteReplicationSetOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteReplicationSetArnRouter = t.router({
  postDeleteReplicationSetArn: t.procedure
    .input(
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
      }),
    )
    .output(DeleteReplicationSetOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
