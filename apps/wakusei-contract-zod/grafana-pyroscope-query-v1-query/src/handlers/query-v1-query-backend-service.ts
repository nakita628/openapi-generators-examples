import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQueryV1QueryBackendServiceInvoke = os.postQueryV1QueryBackendServiceInvoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
