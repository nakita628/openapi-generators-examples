import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrackingSettings = os.getTrackingSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTrackingSettingsClick = os.getTrackingSettingsClick.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTrackingSettingsClick = os.patchTrackingSettingsClick.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTrackingSettingsGoogleAnalytics = os.getTrackingSettingsGoogleAnalytics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTrackingSettingsGoogleAnalytics = os.patchTrackingSettingsGoogleAnalytics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTrackingSettingsOpen = os.getTrackingSettingsOpen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTrackingSettingsOpen = os.patchTrackingSettingsOpen.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTrackingSettingsSubscription = os.getTrackingSettingsSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTrackingSettingsSubscription = os.patchTrackingSettingsSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
