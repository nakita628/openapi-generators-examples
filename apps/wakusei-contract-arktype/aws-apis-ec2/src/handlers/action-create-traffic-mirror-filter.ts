import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTrafficMirrorFilter = os.getActionCreateTrafficMirrorFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateTrafficMirrorFilter = os.postActionCreateTrafficMirrorFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
