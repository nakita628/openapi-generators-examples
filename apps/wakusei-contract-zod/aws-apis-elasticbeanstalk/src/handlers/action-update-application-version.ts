import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateApplicationVersion = os.getActionUpdateApplicationVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateApplicationVersion = os.postActionUpdateApplicationVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
