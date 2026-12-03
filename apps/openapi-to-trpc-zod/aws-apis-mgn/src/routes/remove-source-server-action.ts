import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RemoveSourceServerActionResponseSchema } from '../components'

const t = initTRPC.create()

export const RemoveSourceServerActionRouter = t.router({
  postRemoveSourceServerAction: t.procedure
    .input(
      z.object({
        actionID: z
          .string()
          .regex(/[0-9a-zA-Z]$/)
          .min(1)
          .max(64)
          .meta({ description: 'Source server post migration custom action ID to remove.' }),
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Source server ID of the post migration custom action to remove.' }),
      }),
    )
    .output(RemoveSourceServerActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
