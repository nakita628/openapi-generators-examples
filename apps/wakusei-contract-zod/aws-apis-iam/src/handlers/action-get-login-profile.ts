import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetLoginProfile = os.getActionGetLoginProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetLoginProfile = os.postActionGetLoginProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
