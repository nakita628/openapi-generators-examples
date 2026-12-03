import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteResourcePolicyResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteResourcePolicyRouter = t.router({
  postDeleteResourcePolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PolicyName: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The name of the resource policy to delete.' }),
          PolicyRevisionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteResourcePolicyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
