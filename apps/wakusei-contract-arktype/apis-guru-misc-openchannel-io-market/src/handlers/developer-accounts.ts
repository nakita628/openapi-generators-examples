import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeveloperAccounts = os.getDeveloperAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeveloperAccountsDeveloperAccountId =
  os.getDeveloperAccountsDeveloperAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeveloperAccountsDeveloperAccountId =
  os.postDeveloperAccountsDeveloperAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDeveloperAccountsDeveloperAccountId =
  os.deleteDeveloperAccountsDeveloperAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDeveloperAccountsDeveloperAccountId =
  os.patchDeveloperAccountsDeveloperAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
