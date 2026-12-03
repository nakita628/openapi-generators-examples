import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApplications = os.getApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApplications = os.postApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApplicationsApplicationId = os.getApplicationsApplicationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApplicationsApplicationId = os.deleteApplicationsApplicationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApplicationsApplicationId = os.patchApplicationsApplicationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
