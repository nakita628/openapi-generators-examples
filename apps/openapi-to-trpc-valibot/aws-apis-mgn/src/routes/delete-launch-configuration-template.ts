import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteLaunchConfigurationTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteLaunchConfigurationTemplateRouter = t.router({
  postDeleteLaunchConfigurationTemplate: t.procedure
    .input(
      v.object({
        launchConfigurationTemplateID: v.pipe(
          v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('ID of resource to be deleted.'),
        ),
      }),
    )
    .output(DeleteLaunchConfigurationTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
