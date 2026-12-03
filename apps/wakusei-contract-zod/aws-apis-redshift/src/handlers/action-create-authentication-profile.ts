import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateAuthenticationProfile = os.getActionCreateAuthenticationProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateAuthenticationProfile =
  os.postActionCreateAuthenticationProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
