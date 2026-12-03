import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShuttleSystems = os.getShuttleSystems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShuttleSystems = os.postShuttleSystems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShuttleSystemsShuttleSystemId = os.getShuttleSystemsShuttleSystemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putShuttleSystemsShuttleSystemId = os.putShuttleSystemsShuttleSystemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteShuttleSystemsShuttleSystemId = os.deleteShuttleSystemsShuttleSystemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postShuttleSystemsShuttleSystemIdIssueRegistrationToken =
  os.postShuttleSystemsShuttleSystemIdIssueRegistrationToken.handler(async ({ input }) => { throw new Error('Not implemented') })
