import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDbaasOpensearchNameAclConfig = os.getDbaasOpensearchNameAclConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDbaasOpensearchNameAclConfig = os.putDbaasOpensearchNameAclConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDbaasOpensearchServiceNameUserUsername =
  os.deleteDbaasOpensearchServiceNameUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasOpensearchServiceNameUser = os.postDbaasOpensearchServiceNameUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDbaasOpensearchServiceNameUserUsernamePasswordReset =
  os.putDbaasOpensearchServiceNameUserUsernamePasswordReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasOpensearchNameMaintenanceStart =
  os.putDbaasOpensearchNameMaintenanceStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasOpensearchServiceNameUserUsernamePasswordReveal =
  os.getDbaasOpensearchServiceNameUserUsernamePasswordReveal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasOpensearchName = os.getDbaasOpensearchName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasOpensearchName = os.postDbaasOpensearchName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasOpensearchName = os.putDbaasOpensearchName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasOpensearchName = os.deleteDbaasOpensearchName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
