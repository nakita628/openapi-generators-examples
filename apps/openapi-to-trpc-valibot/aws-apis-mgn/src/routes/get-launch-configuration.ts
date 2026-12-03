import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LaunchConfigurationSchema } from '../components'

const t = initTRPC.create()

export const GetLaunchConfigurationRouter = t.router({
  postGetLaunchConfiguration: t.procedure
    .input(
      v.object({
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Request to get Launch Configuration information by Source Server ID.'),
        ),
      }),
    )
    .output(LaunchConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
