import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWellKnownJwksJson = os.getWellKnownJwksJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWellKnownOpenidConfiguration = os.getWellKnownOpenidConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
