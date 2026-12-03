import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPastMeetingsMeetingIdFiles = os.getPastMeetingsMeetingIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPastMeetingsMeetingIdInstances = os.getPastMeetingsMeetingIdInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPastMeetingsMeetingIdPolls = os.getPastMeetingsMeetingIdPolls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPastMeetingsMeetingUUID = os.getPastMeetingsMeetingUUID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPastMeetingsMeetingUUIDParticipants =
  os.getPastMeetingsMeetingUUIDParticipants.handler(async ({ input }) => { throw new Error('Not implemented') })
