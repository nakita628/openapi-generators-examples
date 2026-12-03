import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateEnvironment = os.getActionUpdateEnvironment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateEnvironment = os.postActionUpdateEnvironment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
