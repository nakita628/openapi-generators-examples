import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRadio = os.getRadio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRadioCallSign = os.getRadioCallSign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRadioCallSignBroadcast = os.getRadioCallSignBroadcast.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
