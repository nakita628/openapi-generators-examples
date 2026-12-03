import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RemoveSourceServerActionResponseSchema } from '../components'

const t = initTRPC.create()

export const RemoveSourceServerActionRouter = t.router({
  postRemoveSourceServerAction: t.procedure
    .input(
      v.object({
        actionID: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Source server post migration custom action ID to remove.'),
        ),
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Source server ID of the post migration custom action to remove.'),
        ),
      }),
    )
    .output(RemoveSourceServerActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
