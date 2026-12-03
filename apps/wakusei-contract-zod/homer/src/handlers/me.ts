import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMe = os.getMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeSettings = os.getMeSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeSettingsCategory = os.putMeSettingsCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeSettingsCategory = os.deleteMeSettingsCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeDashboardsReset = os.postMeDashboardsReset.handler(async ({ input }) => { throw new Error('Not implemented') })
