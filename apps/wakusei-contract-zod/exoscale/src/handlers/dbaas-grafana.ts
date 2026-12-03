import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putDbaasGrafanaNameMaintenanceStart = os.putDbaasGrafanaNameMaintenanceStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDbaasGrafanaServiceNameUserUsernamePasswordReveal =
  os.getDbaasGrafanaServiceNameUserUsernamePasswordReveal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasGrafanaServiceNameUserUsernamePasswordReset =
  os.putDbaasGrafanaServiceNameUserUsernamePasswordReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDbaasGrafanaName = os.getDbaasGrafanaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasGrafanaName = os.postDbaasGrafanaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasGrafanaName = os.putDbaasGrafanaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasGrafanaName = os.deleteDbaasGrafanaName.handler(async ({ input }) => { throw new Error('Not implemented') })
