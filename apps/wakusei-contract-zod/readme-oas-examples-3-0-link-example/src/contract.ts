import { oc } from '@orpc/contract'
import * as z from 'zod'
import { PullrequestSchema, RepositorySchema, UserSchema } from './components'

export const contract = {
  get20UsersUsername: oc
    .route({ method: 'GET', path: '/2.0/users/{username}', successDescription: 'The User' })
    .input(z.object({ username: z.string() }))
    .output(UserSchema),
  get20RepositoriesUsername: oc
    .route({
      method: 'GET',
      path: '/2.0/repositories/{username}',
      successDescription: 'repositories owned by the supplied user',
    })
    .input(z.object({ username: z.string() }))
    .output(z.array(RepositorySchema)),
  get20RepositoriesUsernameSlug: oc
    .route({
      method: 'GET',
      path: '/2.0/repositories/{username}/{slug}',
      successDescription: 'The repository',
    })
    .input(z.object({ username: z.string(), slug: z.string() }))
    .output(RepositorySchema),
  get20RepositoriesUsernameSlugPullrequests: oc
    .route({
      method: 'GET',
      path: '/2.0/repositories/{username}/{slug}/pullrequests',
      successDescription: 'an array of pull request objects',
    })
    .input(
      z.object({
        username: z.string(),
        slug: z.string(),
        state: z.enum(['open', 'merged', 'declined']).exactOptional(),
      }),
    )
    .output(z.array(PullrequestSchema)),
  get20RepositoriesUsernameSlugPullrequestsPid: oc
    .route({
      method: 'GET',
      path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}',
      successDescription: 'a pull request object',
    })
    .input(z.object({ username: z.string(), slug: z.string(), pid: z.string() }))
    .output(PullrequestSchema),
  post20RepositoriesUsernameSlugPullrequestsPidMerge: oc
    .route({
      method: 'POST',
      path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}/merge',
      successStatus: 204,
      successDescription: 'the PR was successfully merged',
    })
    .input(z.object({ username: z.string(), slug: z.string(), pid: z.string() })),
}
