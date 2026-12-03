import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get20UsersUsername = os.get20UsersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get20RepositoriesUsername = os.get20RepositoriesUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get20RepositoriesUsernameSlug = os.get20RepositoriesUsernameSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get20RepositoriesUsernameSlugPullrequests =
  os.get20RepositoriesUsernameSlugPullrequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get20RepositoriesUsernameSlugPullrequestsPid =
  os.get20RepositoriesUsernameSlugPullrequestsPid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post20RepositoriesUsernameSlugPullrequestsPidMerge =
  os.post20RepositoriesUsernameSlugPullrequestsPidMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
