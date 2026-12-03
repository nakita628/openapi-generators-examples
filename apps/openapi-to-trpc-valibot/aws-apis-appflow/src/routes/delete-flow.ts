import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteFlowResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteFlowRouter = t.router({
  postDeleteFlow: t.procedure
    .input(
      v.object({
        flowName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
          v.description(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
        ),
        forceDelete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
            ),
          ),
        ),
      }),
    )
    .output(DeleteFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
