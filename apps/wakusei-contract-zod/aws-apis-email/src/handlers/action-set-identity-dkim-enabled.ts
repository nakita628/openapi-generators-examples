import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetIdentityDkimEnabled = os.getActionSetIdentityDkimEnabled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetIdentityDkimEnabled = os.postActionSetIdentityDkimEnabled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
