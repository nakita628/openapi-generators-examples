import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRegisterPublisher = os.getActionRegisterPublisher.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRegisterPublisher = os.postActionRegisterPublisher.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
