import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StopFlowResponseSchema } from '../components'

const t = initTRPC.create()

export const stopFlowRouter = t.router({
  postStopFlow: t.procedure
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
      }),
    )
    .output(StopFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
