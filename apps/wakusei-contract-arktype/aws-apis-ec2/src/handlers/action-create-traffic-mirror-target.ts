import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTrafficMirrorTarget = os.getActionCreateTrafficMirrorTarget.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateTrafficMirrorTarget = os.postActionCreateTrafficMirrorTarget.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
