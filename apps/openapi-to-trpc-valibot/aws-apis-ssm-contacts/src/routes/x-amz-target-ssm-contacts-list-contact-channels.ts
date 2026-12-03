import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListContactChannelsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListContactChannelsRouter = t.router({
  postXAmzTargetSSMContactsListContactChannels: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ContactId: v.intersect([
          SsmContactsArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact.')),
        ]),
      }),
    )
    .output(ListContactChannelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
