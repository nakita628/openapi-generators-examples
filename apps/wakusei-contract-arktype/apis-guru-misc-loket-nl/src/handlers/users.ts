import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putUsersApplicationsetsApplicationSetId =
  os.putUsersApplicationsetsApplicationSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersApplicationsetsApplicationSetId =
  os.deleteUsersApplicationsetsApplicationSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersInitiatedworkflows = os.getUsersInitiatedworkflows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIntegrations = os.getUsersIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdApplicationsets = os.getUsersUserIdApplicationsets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdApplicationsets = os.postUsersUserIdApplicationsets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdYourcampusurl = os.getUsersUserIdYourcampusurl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
