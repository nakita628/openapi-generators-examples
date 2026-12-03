import { os } from '@orpc/server'
import * as v from 'valibot'
import { PullrequestSchema, RepositorySchema, UserSchema } from '../components'

export const get20UsersUsername = os
  .route({ method: 'GET', path: '/2.0/users/{username}', successDescription: 'The User' })
  .input(v.object({ username: v.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsername = os
  .route({
    method: 'GET',
    path: '/2.0/repositories/{username}',
    successDescription: 'repositories owned by the supplied user',
  })
  .input(v.object({ username: v.string() }))
  .output(v.array(RepositorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsernameSlug = os
  .route({
    method: 'GET',
    path: '/2.0/repositories/{username}/{slug}',
    successDescription: 'The repository',
  })
  .input(v.object({ username: v.string(), slug: v.string() }))
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsernameSlugPullrequests = os
  .route({
    method: 'GET',
    path: '/2.0/repositories/{username}/{slug}/pullrequests',
    successDescription: 'an array of pull request objects',
  })
  .input(
    v.object({
      username: v.string(),
      slug: v.string(),
      state: v.optional(v.picklist(['open', 'merged', 'declined'])),
    }),
  )
  .output(v.array(PullrequestSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsernameSlugPullrequestsPid = os
  .route({
    method: 'GET',
    path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}',
    successDescription: 'a pull request object',
  })
  .input(v.object({ username: v.string(), slug: v.string(), pid: v.string() }))
  .output(PullrequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20RepositoriesUsernameSlugPullrequestsPidMerge = os
  .route({
    method: 'POST',
    path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}/merge',
    successStatus: 204,
    successDescription: 'the PR was successfully merged',
  })
  .input(v.object({ username: v.string(), slug: v.string(), pid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
