import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteBlueGreenDeploymentRouter = t.router({
  getActionDeleteBlueGreenDeployment: t.procedure
    .input(
      z.object({
        BlueGreenDeploymentIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        DeleteTarget: z.boolean().exactOptional(),
        Action: z.literal('DeleteBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteBlueGreenDeployment: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
