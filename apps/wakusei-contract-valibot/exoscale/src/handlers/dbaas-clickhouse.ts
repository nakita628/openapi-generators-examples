import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDbaasClickhouseName = os.getDbaasClickhouseName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasClickhouseName = os.postDbaasClickhouseName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasClickhouseName = os.putDbaasClickhouseName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasClickhouseName = os.deleteDbaasClickhouseName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDbaasClickhouseServiceNameRole = os.getDbaasClickhouseServiceNameRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDbaasClickhouseServiceNameRoleRoleUuid =
  os.deleteDbaasClickhouseServiceNameRoleRoleUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasClickhouseServiceNameUserUsernamePasswordReset =
  os.putDbaasClickhouseServiceNameUserUsernamePasswordReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasClickhouseServiceNameAclConfig =
  os.getDbaasClickhouseServiceNameAclConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasClickhouseServiceNameUser = os.getDbaasClickhouseServiceNameUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDbaasClickhouseServiceNameUser = os.postDbaasClickhouseServiceNameUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDbaasClickhouseServiceNameUserUsernamePasswordReveal =
  os.getDbaasClickhouseServiceNameUserUsernamePasswordReveal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasClickhouseServiceNameUserUserUuid =
  os.deleteDbaasClickhouseServiceNameUserUserUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasClickhouseNameMaintenanceStart =
  os.putDbaasClickhouseNameMaintenanceStart.handler(async ({ input }) => { throw new Error('Not implemented') })
