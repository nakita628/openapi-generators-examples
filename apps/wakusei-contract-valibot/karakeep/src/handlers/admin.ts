import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putAdminUsersUserId = os.putAdminUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminJobsTriggerRecrawl = os.postAdminJobsTriggerRecrawl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminJobsTriggerReindex = os.postAdminJobsTriggerReindex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminJobsTriggerInference = os.postAdminJobsTriggerInference.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
