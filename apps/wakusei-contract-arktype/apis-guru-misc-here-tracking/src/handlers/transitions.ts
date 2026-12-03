import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransitionsV2DevicesTrackingId = os.getTransitionsV2DevicesTrackingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransitionsV2Health = os.getTransitionsV2Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransitionsV2Version = os.getTransitionsV2Version.handler(async ({ input }) => { throw new Error('Not implemented') })
