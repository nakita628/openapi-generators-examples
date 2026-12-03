import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSettingsDashboard = os.getSettingsDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSettingsDashboard = os.patchSettingsDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsReview = os.getSettingsReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSettingsReview = os.patchSettingsReview.handler(async ({ input }) => { throw new Error('Not implemented') })
