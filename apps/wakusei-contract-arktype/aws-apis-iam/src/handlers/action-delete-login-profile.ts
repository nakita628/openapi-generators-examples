import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteLoginProfile = os.getActionDeleteLoginProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteLoginProfile = os.postActionDeleteLoginProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
