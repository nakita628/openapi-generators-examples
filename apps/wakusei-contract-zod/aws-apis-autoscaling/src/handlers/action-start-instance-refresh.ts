import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStartInstanceRefresh = os.getActionStartInstanceRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionStartInstanceRefresh = os.postActionStartInstanceRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
