import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteFlowResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteFlowRouter = t.router({
  postDeleteFlow: t.procedure
    .input(
      z.object({
        flowName: z
          .string()
          .regex(/[a-zA-Z0-9][\w!@#.-]+/)
          .max(256)
          .meta({
            description:
              ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          }),
        forceDelete: z
          .boolean()
          .meta({
            description:
              ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
          })
          .exactOptional(),
      }),
    )
    .output(DeleteFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
