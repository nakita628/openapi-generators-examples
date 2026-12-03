import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        AccountIds: v.pipe(
          v.array(NonEmptyStringSchema),
          v.description(
            'The list of prospective member account IDs for which to decline an invitation.',
          ),
        ),
      }),
    )
    .output(DeclineInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationsDelete: t.procedure
    .input(
      v.object({
        AccountIds: v.pipe(
          v.array(NonEmptyStringSchema),
          v.description(
            'The list of member account IDs that received the invitations you want to delete.',
          ),
        ),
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
      v.partial(
        v.object({
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
