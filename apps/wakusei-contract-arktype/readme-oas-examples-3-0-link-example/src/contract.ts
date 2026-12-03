import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { PullrequestSchema, RepositorySchema, UserSchema } from './components'

export const contract = {
  get20UsersUsername: oc
    .route({ method: 'GET', path: '/2.0/users/{username}', successDescription: 'The User' })
    .input(type({ username: type('string') }))
    .output(UserSchema),
  get20RepositoriesUsername: oc
    .route({
      method: 'GET',
      path: '/2.0/repositories/{username}',
      successDescription: 'repositories owned by the supplied user',
    })
    .input(type({ username: type('string') }))
    .output(type(RepositorySchema).array()),
  get20RepositoriesUsernameSlug: oc
    .route({
      method: 'GET',
      path: '/2.0/repositories/{username}/{slug}',
      successDescription: 'The repository',
    })
    .input(type({ username: type('string'), slug: type('string') }))
    .output(RepositorySchema),
  get20RepositoriesUsernameSlugPullrequests: oc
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
    .output(type(PullrequestSchema).array()),
  get20RepositoriesUsernameSlugPullrequestsPid: oc
    .route({
      method: 'GET',
      path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}',
      successDescription: 'a pull request object',
    })
    .input(type({ username: type('string'), slug: type('string'), pid: type('string') }))
    .output(PullrequestSchema),
  post20RepositoriesUsernameSlugPullrequestsPidMerge: oc
    .route({
      method: 'POST',
      path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}/merge',
      successStatus: 204,
      successDescription: 'the PR was successfully merged',
    })
    .input(type({ username: type('string'), slug: type('string'), pid: type('string') })),
}
