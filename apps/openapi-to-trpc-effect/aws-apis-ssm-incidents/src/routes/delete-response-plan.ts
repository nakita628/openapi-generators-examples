import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteResponsePlanOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteResponsePlanRouter = t.router({
  postDeleteResponsePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          arn: Schema.String.check(
            Schema.isPattern(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({ description: 'The Amazon Resource Name (ARN) of the response plan.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteResponsePlanOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
