import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFlowResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteFlowRouter = t.router({
  postDeleteFlow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flowName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][\w!@#.-]+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          }),
          forceDelete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteFlowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
