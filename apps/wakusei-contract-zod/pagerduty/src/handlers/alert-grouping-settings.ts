import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAlertGroupingSettings = os.getAlertGroupingSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlertGroupingSettings = os.postAlertGroupingSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlertGroupingSettingsId = os.getAlertGroupingSettingsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAlertGroupingSettingsId = os.putAlertGroupingSettingsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAlertGroupingSettingsId = os.deleteAlertGroupingSettingsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
