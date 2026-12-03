import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLaunchConfigurationTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteLaunchConfigurationTemplateRouter = t.router({
  postDeleteLaunchConfigurationTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          launchConfigurationTemplateID: Schema.String.check(
            Schema.isPattern(/^lct-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 21, {
              expected: 'a string of 21 characters',
            }),
          ).annotate({ description: 'ID of resource to be deleted.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteLaunchConfigurationTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
