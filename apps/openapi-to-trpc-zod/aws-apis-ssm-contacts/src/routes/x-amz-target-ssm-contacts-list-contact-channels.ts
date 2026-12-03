import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListContactChannelsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListContactChannelsRouter = t.router({
  postXAmzTargetSSMContactsListContactChannels: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ContactId: z.intersection(
          SsmContactsArnSchema,
          z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact.' }),
        ),
      }),
    )
    .output(ListContactChannelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
