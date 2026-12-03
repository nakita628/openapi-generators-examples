import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIndexPhpOcmShares = os.postIndexPhpOcmShares.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIndexPhpOcmNotifications = os.postIndexPhpOcmNotifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
