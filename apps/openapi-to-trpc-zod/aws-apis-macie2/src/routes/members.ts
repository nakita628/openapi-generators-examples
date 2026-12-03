import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maxResults: z.int().min(1).max(25).exactOptional(),
        nextToken: z.string().exactOptional(),
        onlyAssociated: z.string().exactOptional(),
      }),
    )
    .output(ListMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembers: t.procedure
    .input(
      z.object({
        account: z
          .object({
            accountId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Web Services account ID for the account.' }),
              )
              .exactOptional(),
            email: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The email address for the account.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the details of an account to associate with an Amazon Macie administrator account.',
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeleteMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersDisassociateId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DisassociateMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
