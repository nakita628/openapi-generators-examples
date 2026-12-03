import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTrafficMirrorTarget = os.getActionDeleteTrafficMirrorTarget.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteTrafficMirrorTarget = os.postActionDeleteTrafficMirrorTarget.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
