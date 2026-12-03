import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResourceProfilesResourceArn = os.getResourceProfilesResourceArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchResourceProfilesResourceArn = os.patchResourceProfilesResourceArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
