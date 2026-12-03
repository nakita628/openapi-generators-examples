import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  ListInvitationsResponseSchema,
  NonEmptyStringSchema,
} from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  postInvitationsDecline: t.procedure
    .input(
      z.object({
        AccountIds: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              'The list of prospective member account IDs for which to decline an invitation.',
          }),
      }),
    )
    .output(DeclineInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationsDelete: t.procedure
    .input(
      z.object({
        AccountIds: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              'The list of member account IDs that received the invitations you want to delete.',
          }),
      }),
    )
    .output(DeleteInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsCount: t.procedure.output(GetInvitationsCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInvitations: t.procedure
    .input(
      z.object({
        MaxResults: z.int().min(1).max(50).exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
