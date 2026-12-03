import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUser = os.getUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserEmails = os.getUserEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserEmailsEmail = os.getUserEmailsEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserPermissionsRepositories = os.getUserPermissionsRepositories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserPermissionsWorkspaces = os.getUserPermissionsWorkspaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
