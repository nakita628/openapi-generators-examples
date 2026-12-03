import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSwitchoverBlueGreenDeploymentRouter = t.router({
  getActionSwitchoverBlueGreenDeployment: t.procedure
    .input(
      z.object({
        BlueGreenDeploymentIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        SwitchoverTimeout: z.int().min(30).exactOptional(),
        Action: z.literal('SwitchoverBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSwitchoverBlueGreenDeployment: t.procedure
    .input(
      z.object({
        Action: z.literal('SwitchoverBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
