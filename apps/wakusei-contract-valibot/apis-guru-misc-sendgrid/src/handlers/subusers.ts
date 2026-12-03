import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubusers = os.getSubusers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubusers = os.postSubusers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubusersReputations = os.getSubusersReputations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubusersStats = os.getSubusersStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubusersStatsMonthly = os.getSubusersStatsMonthly.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubusersStatsSums = os.getSubusersStatsSums.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSubusersSubuserName = os.deleteSubusersSubuserName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSubusersSubuserName = os.patchSubusersSubuserName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubusersSubuserNameIps = os.putSubusersSubuserNameIps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubusersSubuserNameMonitor = os.getSubusersSubuserNameMonitor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubusersSubuserNameMonitor = os.postSubusersSubuserNameMonitor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSubusersSubuserNameMonitor = os.putSubusersSubuserNameMonitor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSubusersSubuserNameMonitor = os.deleteSubusersSubuserNameMonitor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubusersSubuserNameStatsMonthly = os.getSubusersSubuserNameStatsMonthly.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
