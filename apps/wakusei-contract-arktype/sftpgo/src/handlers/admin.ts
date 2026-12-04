import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putAdminChangepwd = os.putAdminChangepwd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminProfile = os.getAdminProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminProfile = os.putAdminProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdmin2faRecoverycodes = os.getAdmin2faRecoverycodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdmin2faRecoverycodes = os.postAdmin2faRecoverycodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminTotpConfigs = os.getAdminTotpConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminTotpGenerate = os.postAdminTotpGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminTotpValidate = os.postAdminTotpValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminTotpSave = os.postAdminTotpSave.handler(async ({ input }) => { throw new Error('Not implemented') })
