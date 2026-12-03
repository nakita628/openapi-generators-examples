import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      nextToken: v.optional(v.string()),
      onlyAssociated: v.optional(v.string()),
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
    v.object({
      account: v.pipe(
        v.partial(
          v.object({
            accountId: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The Amazon Web Services account ID for the account.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersId = os
  .route({
    method: 'GET',
    path: '/members/{id}',
    description:
      "Retrieves information about an account that's associated with an Amazon Macie administrator account.",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(DeleteMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersDisassociateId = os
  .route({
    method: 'POST',
    path: '/members/disassociate/{id}',
    description: 'Disassociates an Amazon Macie administrator account from a member account.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(DisassociateMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
