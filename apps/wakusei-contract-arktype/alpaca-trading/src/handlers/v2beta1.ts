import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2beta1EventsActivities = os.getV2beta1EventsActivities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
