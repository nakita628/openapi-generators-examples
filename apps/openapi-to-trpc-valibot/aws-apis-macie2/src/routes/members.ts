import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateMemberResponseSchema,
  DeleteMemberResponseSchema,
  DisassociateMemberResponseSchema,
  GetMemberResponseSchema,
  ListMembersResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembers: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
          nextToken: v.string(),
          onlyAssociated: v.string(),
        }),
      ),
    )
    .output(ListMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembers: t.procedure
    .input(
      v.object({
        account: v.pipe(
          v.partial(
            v.object({
              accountId: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Web Services account ID for the account.'),
                ),
              ]),
              email: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The email address for the account.')),
              ]),
            }),
          ),
          v.description(
            'Specifies the details of an account to associate with an Amazon Macie administrator account.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
            ),
          ),
        ),
      }),
    )
    .output(CreateMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeleteMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersDisassociateId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DisassociateMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
