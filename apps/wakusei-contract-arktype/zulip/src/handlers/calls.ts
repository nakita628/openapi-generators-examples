import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCallsBigbluebuttonCreate = os.getCallsBigbluebuttonCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCallsNextcloudTalkCreate = os.postCallsNextcloudTalkCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCallsWebexCreate = os.postCallsWebexCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsGoogleMeetCreate = os.postCallsGoogleMeetCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCallsConstructorgroupsCreate = os.postCallsConstructorgroupsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
