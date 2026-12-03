import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateMemberResponseSchema,
  DeleteMemberResponseSchema,
  DisassociateMemberResponseSchema,
  GetMemberResponseSchema,
  ListMembersResponseSchema,
  StringSchema,
} from '../components'

export const getMembers = os
  .route({
    method: 'GET',
    path: '/members',
    description:
      'Retrieves information about the accounts that are associated with an Amazon Macie administrator account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(25),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      onlyAssociated: z.string().exactOptional(),
    }),
  )
  .output(ListMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembers = os
  .route({
    method: 'POST',
    path: '/members',
    description: 'Associates an account with an Amazon Macie administrator account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      account: z
        .object({
          accountId: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'The Amazon Web Services account ID for the account.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersId = os
  .route({
    method: 'GET',
    path: '/members/{id}',
    description:
      "Retrieves information about an account that's associated with an Amazon Macie administrator account.",
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(GetMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersId = os
  .route({
    method: 'DELETE',
    path: '/members/{id}',
    description:
      'Deletes the association between an Amazon Macie administrator account and an account.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(DeleteMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersDisassociateId = os
  .route({
    method: 'POST',
    path: '/members/disassociate/{id}',
    description: 'Disassociates an Amazon Macie administrator account from a member account.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(DisassociateMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
