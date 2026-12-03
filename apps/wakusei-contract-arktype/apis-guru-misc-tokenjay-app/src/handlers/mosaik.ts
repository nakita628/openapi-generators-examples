import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMosaikBabelfee = os.getMosaikBabelfee.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMosaikBabelfeeNewoffer = os.getMosaikBabelfeeNewoffer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMosaikBabelfeeNewofferDoit = os.postMosaikBabelfeeNewofferDoit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMosaikBabelfeeNewofferNewInput = os.postMosaikBabelfeeNewofferNewInput.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMosaikBabelfeeNotificationcheck = os.getMosaikBabelfeeNotificationcheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMosaikBoxconsolidation = os.getMosaikBoxconsolidation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMosaikBoxconsolidationConsolidateP2pkaddress =
  os.getMosaikBoxconsolidationConsolidateP2pkaddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMosaikTokenburn = os.getMosaikTokenburn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMosaikTokenburnGetUuid = os.getMosaikTokenburnGetUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMosaikTokenburnPrepare = os.postMosaikTokenburnPrepare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
