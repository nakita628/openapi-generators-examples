import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVXReferenceIpos = os.getVXReferenceIpos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVXReferenceTickersIdEvents = os.getVXReferenceTickersIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
