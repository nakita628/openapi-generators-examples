import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersMeCalendarList = os.getUsersMeCalendarList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeCalendarList = os.postUsersMeCalendarList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeCalendarListWatch = os.postUsersMeCalendarListWatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersMeCalendarListCalendarId = os.getUsersMeCalendarListCalendarId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUsersMeCalendarListCalendarId = os.putUsersMeCalendarListCalendarId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersMeCalendarListCalendarId = os.deleteUsersMeCalendarListCalendarId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUsersMeCalendarListCalendarId = os.patchUsersMeCalendarListCalendarId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersMeSettings = os.getUsersMeSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeSettingsWatch = os.postUsersMeSettingsWatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMeSettingsSetting = os.getUsersMeSettingsSetting.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
