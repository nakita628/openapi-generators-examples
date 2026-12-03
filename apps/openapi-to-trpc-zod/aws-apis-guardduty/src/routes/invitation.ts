import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountIdSchema,
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  ListInvitationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const invitationRouter = t.router({
  postInvitationDecline: t.procedure
    .input(
      z.object({
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
          }),
      }),
    )
    .output(DeclineInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationDelete: t.procedure
    .input(
      z.object({
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
          }),
      }),
    )
    .output(DeleteInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationCount: t.procedure.output(GetInvitationsCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInvitation: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
