import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTrafficMirrorFilter = os.getActionDeleteTrafficMirrorFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteTrafficMirrorFilter = os.postActionDeleteTrafficMirrorFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
