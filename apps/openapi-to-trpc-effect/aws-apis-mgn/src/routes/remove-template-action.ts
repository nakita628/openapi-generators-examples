import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemoveTemplateActionResponseSchema } from '../components'

const t = initTRPC.create()

export const RemoveTemplateActionRouter = t.router({
  postRemoveTemplateAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actionID: Schema.String.check(
            Schema.isPattern(/[0-9a-zA-Z]$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Template post migration custom action ID to remove.' }),
          launchConfigurationTemplateID: Schema.String.check(
            Schema.isPattern(/^lct-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 21, {
              expected: 'a string of 21 characters',
            }),
          ).annotate({
            description:
              'Launch configuration template ID of the post migration custom action to remove.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveTemplateActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
