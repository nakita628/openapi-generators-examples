import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LaunchConfigurationSchema } from '../components'

const t = initTRPC.create()

export const GetLaunchConfigurationRouter = t.router({
  postGetLaunchConfiguration: t.procedure
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({
            description: 'Request to get Launch Configuration information by Source Server ID.',
          }),
      }),
    )
    .output(LaunchConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
