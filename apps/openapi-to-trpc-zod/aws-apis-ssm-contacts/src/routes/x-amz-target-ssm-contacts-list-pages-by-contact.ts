import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPagesByContactResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPagesByContactRouter = t.router({
  postXAmzTargetSSMContactsListPagesByContact: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ContactId: z.intersection(
          SsmContactsArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the contact you are retrieving engagements for.',
            }),
        ),
      }),
    )
    .output(ListPagesByContactResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
