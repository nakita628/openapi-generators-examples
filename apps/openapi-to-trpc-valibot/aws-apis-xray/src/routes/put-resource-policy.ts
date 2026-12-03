import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PutResourcePolicyResultSchema } from '../components'

const t = initTRPC.create()

export const PutResourcePolicyRouter = t.router({
  postPutResourcePolicy: t.procedure
    .input(
      v.object({
        PolicyName: v.pipe(
          v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
          ),
        ),
        PolicyDocument: v.pipe(
          v.string(),
          v.description('The resource policy document, which can be up to 5kb in size.'),
        ),
        PolicyRevisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
            ),
          ),
        ),
        BypassPolicyLockoutCheck: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
            ),
          ),
        ),
      }),
    )
    .output(PutResourcePolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
