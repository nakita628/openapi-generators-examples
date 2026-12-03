import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyAuthenticationProfile = os.getActionModifyAuthenticationProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyAuthenticationProfile =
  os.postActionModifyAuthenticationProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
