import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRemotesPushE2eeRegister = os.postRemotesPushE2eeRegister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
