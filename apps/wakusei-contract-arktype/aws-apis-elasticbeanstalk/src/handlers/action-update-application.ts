import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateApplication = os.getActionUpdateApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateApplication = os.postActionUpdateApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
