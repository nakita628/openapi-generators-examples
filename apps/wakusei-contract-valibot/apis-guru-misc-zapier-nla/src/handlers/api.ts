import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1Check = os.getApiV1Check.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ConfigurationLink = os.getApiV1ConfigurationLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Exposed = os.getApiV1Exposed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1ExposedExposedAppActionIdExecute =
  os.postApiV1ExposedExposedAppActionIdExecute.handler(async ({ input }) => { throw new Error('Not implemented') })
