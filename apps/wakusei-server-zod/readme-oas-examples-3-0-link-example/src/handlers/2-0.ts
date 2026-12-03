import { os } from '@orpc/server'
import * as z from 'zod'
import { PullrequestSchema, RepositorySchema, UserSchema } from '../components'

export const get20UsersUsername = os
  .route({ method: 'GET', path: '/2.0/users/{username}', successDescription: 'The User' })
  .input(z.object({ username: z.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsername = os
  .route({
    method: 'GET',
    path: '/2.0/repositories/{username}',
    successDescription: 'repositories owned by the supplied user',
  })
  .input(z.object({ username: z.string() }))
  .output(z.array(RepositorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsernameSlug = os
  .route({
    method: 'GET',
    path: '/2.0/repositories/{username}/{slug}',
    successDescription: 'The repository',
  })
  .input(z.object({ username: z.string(), slug: z.string() }))
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsernameSlugPullrequests = os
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
  .output(z.array(PullrequestSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20RepositoriesUsernameSlugPullrequestsPid = os
  .route({
    method: 'GET',
    path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}',
    successDescription: 'a pull request object',
  })
  .input(z.object({ username: z.string(), slug: z.string(), pid: z.string() }))
  .output(PullrequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20RepositoriesUsernameSlugPullrequestsPidMerge = os
  .route({
    method: 'POST',
    path: '/2.0/repositories/{username}/{slug}/pullrequests/{pid}/merge',
    successStatus: 204,
    successDescription: 'the PR was successfully merged',
  })
  .input(z.object({ username: z.string(), slug: z.string(), pid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
