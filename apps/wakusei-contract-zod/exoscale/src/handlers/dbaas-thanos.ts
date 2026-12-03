import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putDbaasThanosNameMaintenanceStart = os.putDbaasThanosNameMaintenanceStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDbaasThanosServiceNameUserUsernamePasswordReveal =
  os.getDbaasThanosServiceNameUserUsernamePasswordReveal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasThanosName = os.getDbaasThanosName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasThanosName = os.postDbaasThanosName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasThanosName = os.putDbaasThanosName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasThanosName = os.deleteDbaasThanosName.handler(async ({ input }) => { throw new Error('Not implemented') })
