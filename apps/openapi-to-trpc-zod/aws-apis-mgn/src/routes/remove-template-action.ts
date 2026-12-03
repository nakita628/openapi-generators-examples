import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RemoveTemplateActionResponseSchema } from '../components'

const t = initTRPC.create()

export const RemoveTemplateActionRouter = t.router({
  postRemoveTemplateAction: t.procedure
    .input(
      z.object({
        actionID: z
          .string()
          .regex(/[0-9a-zA-Z]$/)
          .min(1)
          .max(64)
          .meta({ description: 'Template post migration custom action ID to remove.' }),
        launchConfigurationTemplateID: z
          .string()
          .regex(/^lct-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({
            description:
              'Launch configuration template ID of the post migration custom action to remove.',
          }),
      }),
    )
    .output(RemoveTemplateActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
