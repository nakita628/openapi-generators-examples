import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteHsmConfiguration = os.getActionDeleteHsmConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteHsmConfiguration = os.postActionDeleteHsmConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
