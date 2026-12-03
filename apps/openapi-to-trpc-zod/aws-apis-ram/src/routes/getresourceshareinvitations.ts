import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetResourceShareInvitationsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const getresourceshareinvitationsRouter = t.router({
  postGetresourceshareinvitations: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceShareInvitationArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
          })
          .exactOptional(),
        resourceShareArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
          })
          .exactOptional(),
      }),
    )
    .output(GetResourceShareInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
