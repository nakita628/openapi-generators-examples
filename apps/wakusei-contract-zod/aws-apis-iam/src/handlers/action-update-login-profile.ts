import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateLoginProfile = os.getActionUpdateLoginProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateLoginProfile = os.postActionUpdateLoginProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
