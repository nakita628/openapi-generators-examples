import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPagesByContactResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPagesByContactRouter = t.router({
  postXAmzTargetSSMContactsListPagesByContact: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ContactId: v.intersect([
          SsmContactsArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the contact you are retrieving engagements for.',
            ),
          ),
        ]),
      }),
    )
    .output(ListPagesByContactResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
