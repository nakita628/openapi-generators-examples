import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQtlsMappedChrStartStopMapKey = os.getQtlsMappedChrStartStopMapKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQtlsChrStartStopMapKey = os.getQtlsChrStartStopMapKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQtlsRgdId = os.getQtlsRgdId.handler(async ({ input }) => { throw new Error('Not implemented') })
