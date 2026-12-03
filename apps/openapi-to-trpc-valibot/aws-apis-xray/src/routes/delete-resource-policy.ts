import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteResourcePolicyResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteResourcePolicyRouter = t.router({
  postDeleteResourcePolicy: t.procedure
    .input(
      v.object({
        PolicyName: v.pipe(
          v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the resource policy to delete.'),
        ),
        PolicyRevisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
            ),
          ),
        ),
      }),
    )
    .output(DeleteResourcePolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
