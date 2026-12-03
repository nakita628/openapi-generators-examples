import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAssistantA11yMode = os.postAssistantA11yMode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssistantAlarms = os.getAssistantAlarms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssistantAlarmsDelete = os.postAssistantAlarmsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAssistantAlarmsVolume = os.postAssistantAlarmsVolume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAssistantCheckReadyStatus = os.postAssistantCheckReadyStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAssistantNotifications = os.postAssistantNotifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAssistantSetNightModeParams = os.postAssistantSetNightModeParams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
