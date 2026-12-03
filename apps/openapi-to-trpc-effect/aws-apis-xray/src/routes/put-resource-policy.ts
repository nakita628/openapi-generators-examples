import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutResourcePolicyResultSchema } from '../components'

const t = initTRPC.create()

export const PutResourcePolicyRouter = t.router({
  postPutResourcePolicy: t.procedure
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
          ).annotate({
            description:
              'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
          }),
          PolicyDocument: Schema.String.annotate({
            description: 'The resource policy document, which can be up to 5kb in size.',
          }),
          PolicyRevisionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
            }),
          ),
          BypassPolicyLockoutCheck: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutResourcePolicyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
