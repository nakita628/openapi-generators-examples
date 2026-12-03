import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSentryAppsSentryAppIdOrSlug = os.getSentryAppsSentryAppIdOrSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSentryAppsSentryAppIdOrSlug = os.putSentryAppsSentryAppIdOrSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSentryAppsSentryAppIdOrSlug = os.deleteSentryAppsSentryAppIdOrSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
