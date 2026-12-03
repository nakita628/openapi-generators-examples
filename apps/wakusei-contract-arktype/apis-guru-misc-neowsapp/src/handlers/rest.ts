import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRestV1Feed = os.getRestV1Feed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRestV1FeedToday = os.getRestV1FeedToday.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRestV1NeoBrowse = os.getRestV1NeoBrowse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRestV1NeoSentry = os.getRestV1NeoSentry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRestV1NeoSentryAsteroidId = os.getRestV1NeoSentryAsteroidId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRestV1NeoAsteroidId = os.getRestV1NeoAsteroidId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRestV1Stats = os.getRestV1Stats.handler(async ({ input }) => { throw new Error('Not implemented') })
