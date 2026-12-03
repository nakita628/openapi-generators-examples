import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteLaunchConfigurationTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteLaunchConfigurationTemplateRouter = t.router({
  postDeleteLaunchConfigurationTemplate: t.procedure
    .input(
      z.object({
        launchConfigurationTemplateID: z
          .string()
          .regex(/^lct-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'ID of resource to be deleted.' }),
      }),
    )
    .output(DeleteLaunchConfigurationTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
