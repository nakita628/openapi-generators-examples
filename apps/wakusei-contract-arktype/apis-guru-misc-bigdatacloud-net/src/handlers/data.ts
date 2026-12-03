import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataIpGeolocationFull = os.getDataIpGeolocationFull.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataIpGeolocationWithConfidence = os.getDataIpGeolocationWithConfidence.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
