import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VersionLabelSchema } from '../components'

const t = initTRPC.create()

export const ActionComposeEnvironmentsRouter = t.router({
  getActionComposeEnvironments: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100).exactOptional(),
        GroupName: z.string().min(1).max(19).exactOptional(),
        VersionLabels: z.array(VersionLabelSchema).exactOptional(),
        Action: z.literal('ComposeEnvironments'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionComposeEnvironments: t.procedure
    .input(z.object({ Action: z.literal('ComposeEnvironments'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
