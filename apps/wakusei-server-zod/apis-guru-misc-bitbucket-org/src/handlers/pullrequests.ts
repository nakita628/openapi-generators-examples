import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      selected_user: z.string(),
      state: z.enum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']).exactOptional(),
    }),
  )
  .output(PaginatedPullrequestsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
