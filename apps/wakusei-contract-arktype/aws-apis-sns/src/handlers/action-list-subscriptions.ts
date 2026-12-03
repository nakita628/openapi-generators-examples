import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListSubscriptions = os.getActionListSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListSubscriptions = os.postActionListSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
