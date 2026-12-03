import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteAuthenticationProfile = os.getActionDeleteAuthenticationProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteAuthenticationProfile =
  os.postActionDeleteAuthenticationProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
