import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { PullrequestSchema, RepositorySchema, UserSchema } from './components'

export const contract = {
  get20UsersUsername: oc
    .route({ method: 'GET', path: '/2.0/users/{username}', successDescription: 'The User' })
    .input(v.object({ username: v.string() }))
    .output(UserSchema),
  get20RepositoriesUsername: oc
    .route({
      method: 'GET',
      path: '/2.0/repositories/{username}',
      successDescription: 'repositories owned by the supplied user',
    })
    .input(v.object({ username: v.string() }))
    .output(v.array(RepositorySchema)),
  get20RepositoriesUsernameSlug: oc
    .route({
      method: 'GET',
      path: '/2.0/repositories/{username}/{slug}',
      successDescription: 'The repository',
    })
    .input(v.object({ username: v.string(), slug: v.string() }))
    .output(RepositorySchema),
  get20RepositoriesUsernameSlugPullrequests: oc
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
    .output(v.array(PullrequestSchema)),
  get20RepositoriesUsernameSlugPullrequestsPid: oc
    .route({
      method: 'GET',
      path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}',
      successDescription: 'a pull request object',
    })
    .input(v.object({ username: v.string(), slug: v.string(), pid: v.string() }))
    .output(PullrequestSchema),
  post20RepositoriesUsernameSlugPullrequestsPidMerge: oc
    .route({
      method: 'POST',
      path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}/merge',
      successStatus: 204,
      successDescription: 'the PR was successfully merged',
    })
    .input(v.object({ username: v.string(), slug: v.string(), pid: v.string() })),
}
