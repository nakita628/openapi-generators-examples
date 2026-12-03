import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListTypeRegistrations = os.getActionListTypeRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListTypeRegistrations = os.postActionListTypeRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
