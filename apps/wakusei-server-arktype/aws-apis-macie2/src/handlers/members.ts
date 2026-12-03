import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': type('string'),
      'onlyAssociated?': type('string'),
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
    type({
      account: type({
        'accountId?': type(StringSchema).and(
          type('unknown').describe('The Amazon Web Services account ID for the account.'),
        ),
        'email?': type(StringSchema).and(
          type('unknown').describe('The email address for the account.'),
        ),
      }).describe(
        'Specifies the details of an account to associate with an Amazon Macie administrator account.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(DeleteMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersDisassociateId = os
  .route({
    method: 'POST',
    path: '/members/disassociate/{id}',
    description: 'Disassociates an Amazon Macie administrator account from a member account.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(DisassociateMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
