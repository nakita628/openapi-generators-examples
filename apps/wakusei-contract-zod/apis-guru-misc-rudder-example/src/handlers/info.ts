import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInfo = os.getInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInfoDetailsEndpointName = os.getInfoDetailsEndpointName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInfoSectionId = os.getInfoSectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
