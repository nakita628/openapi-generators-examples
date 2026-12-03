import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLiasettingsBatch = os.postLiasettingsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLiasettingsPosdataproviders = os.getLiasettingsPosdataproviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
