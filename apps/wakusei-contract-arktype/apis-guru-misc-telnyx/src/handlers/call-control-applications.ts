import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCallControlApplications = os.getCallControlApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCallControlApplications = os.postCallControlApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCallControlApplicationsId = os.getCallControlApplicationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCallControlApplicationsId = os.deleteCallControlApplicationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCallControlApplicationsId = os.patchCallControlApplicationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
