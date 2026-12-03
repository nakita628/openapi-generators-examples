import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAlternativeEaseeLastSessions = os.getAlternativeEaseeLastSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlternativeOcppLastSessions = os.getAlternativeOcppLastSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlternativeOpenmeterActivities = os.getAlternativeOpenmeterActivities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlternativeOpenmeterMeters = os.getAlternativeOpenmeterMeters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlternativeOpenmeterReadings = os.getAlternativeOpenmeterReadings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
