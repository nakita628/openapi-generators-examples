import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['search'],
    summary: 'getSearch()',
    successDescription: 'Success',
  })
  .input(
    type({
      query: type('string'),
      'idBoards?': type('string'),
      idOrganizations: type('string'),
      'idCards?': type('string'),
      'modelTypes?': type('string'),
      'board_fields?': type('string'),
      'boards_limit?': type('string'),
      'card_fields?': type('string'),
      'cards_limit?': type('string'),
      'cards_page?': type('string'),
      'card_board?': type('string'),
      'card_list?': type('string'),
      'card_members?': type('string'),
      'card_stickers?': type('string'),
      'card_attachments?': type('string'),
      'organization_fields?': type('string'),
      'organizations_limit?': type('string'),
      'member_fields?': type('string'),
      'members_limit?': type('string'),
      'partial?': type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchMembers = os
  .route({
    method: 'GET',
    path: '/search/members',
    tags: ['search'],
    summary: 'getSearchMembers()',
    successDescription: 'Success',
  })
  .input(
    type({
      query: type('string'),
      'limit?': type('string'),
      'idBoard?': type('string'),
      'idOrganization?': type('string'),
      'onlyOrgMembers?': type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
