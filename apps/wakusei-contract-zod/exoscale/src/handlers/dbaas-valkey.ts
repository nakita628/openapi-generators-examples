import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDbaasValkeyNameMigrationStop = os.postDbaasValkeyNameMigrationStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDbaasValkeyServiceNameUserUsernamePasswordReset =
  os.putDbaasValkeyServiceNameUserUsernamePasswordReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasValkeyServiceNameUserUsername =
  os.putDbaasValkeyServiceNameUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasValkeyServiceNameUserUsername =
  os.deleteDbaasValkeyServiceNameUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasValkeyName = os.getDbaasValkeyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasValkeyName = os.postDbaasValkeyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasValkeyName = os.putDbaasValkeyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasValkeyName = os.deleteDbaasValkeyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasValkeyNameMaintenanceStart = os.putDbaasValkeyNameMaintenanceStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDbaasValkeyServiceNameUserUsernamePasswordReveal =
  os.getDbaasValkeyServiceNameUserUsernamePasswordReveal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasValkeyServiceNameUser = os.getDbaasValkeyServiceNameUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDbaasValkeyServiceNameUser = os.postDbaasValkeyServiceNameUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
