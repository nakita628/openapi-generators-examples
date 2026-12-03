import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDecodeCarEpiVinSpecs = os.getDecodeCarEpiVinSpecs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDecodeCarNeovinVinSpecs = os.getDecodeCarNeovinVinSpecs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDecodeCarVinSpecs = os.getDecodeCarVinSpecs.handler(async ({ input }) => { throw new Error('Not implemented') })
