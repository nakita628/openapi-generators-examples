import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaginatedPullrequestsSchema } from '../components'

export const getPullrequestsSelectedUser = os
  .route({
    method: 'GET',
    path: '/pullrequests/{selected_user}',
    tags: ['Pullrequests'],
    summary: 'List pull requests for a user',
    description:
      'Returns all pull requests authored by the specified user.\n\nBy default only open pull requests are returned. This can be controlled\nusing the `state` query parameter. To retrieve pull requests that are\nin one of multiple states, repeat the `state` parameter for each\nindividual state.\n\nThis endpoint also supports filtering and sorting of the results. See\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.',
    successDescription: 'All pull requests authored by the specified user.',
  })
  .input(
    v.object({
      selected_user: v.string(),
      state: v.optional(v.picklist(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])),
    }),
  )
  .output(PaginatedPullrequestsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
