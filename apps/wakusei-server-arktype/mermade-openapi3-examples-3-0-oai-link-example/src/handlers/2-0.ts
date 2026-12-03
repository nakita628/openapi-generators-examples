import { os } from '@orpc/server'
import { type } from 'arktype'
import { PullrequestSchema, RepositorySchema, UserSchema } from '../components'

export const get20UsersUsername = os
  .route({ method: 'GET', path: '/2.0/users/{username}', successDescription: 'The User' })
  .input(type({ username: type('string') }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsername = os
  .route({
    method: 'GET',
    path: '/2.0/repositories/{username}',
    successDescription: 'repositories owned by the supplied user',
  })
  .input(type({ username: type('string') }))
  .output(type(RepositorySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsernameSlug = os
  .route({
    method: 'GET',
    path: '/2.0/repositories/{username}/{slug}',
    successDescription: 'The repository',
  })
  .input(type({ username: type('string'), slug: type('string') }))
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsernameSlugPullrequests = os
  .route({
    method: 'GET',
    path: '/2.0/repositories/{username}/{slug}/pullrequests',
    successDescription: 'an array of pull request objects',
  })
  .input(
    type({
      username: type('string'),
      slug: type('string'),
      'state?': type("'open' | 'merged' | 'declined'"),
    }),
  )
  .output(type(PullrequestSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsernameSlugPullrequestsPid = os
  .route({
    method: 'GET',
    path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}',
    successDescription: 'a pull request object',
  })
  .input(type({ username: type('string'), slug: type('string'), pid: type('string') }))
  .output(PullrequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20RepositoriesUsernameSlugPullrequestsPidMerge = os
  .route({
    method: 'POST',
    path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}/merge',
    successStatus: 204,
    successDescription: 'the PR was successfully merged',
  })
  .input(type({ username: type('string'), slug: type('string'), pid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
