import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReportActivities = os.getReportActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportCloudRecording = os.getReportCloudRecording.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportDaily = os.getReportDaily.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportMeetingsMeetingId = os.getReportMeetingsMeetingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportMeetingsMeetingIdParticipants =
  os.getReportMeetingsMeetingIdParticipants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportMeetingsMeetingIdPolls = os.getReportMeetingsMeetingIdPolls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportOperationlogs = os.getReportOperationlogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportTelephone = os.getReportTelephone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportUsers = os.getReportUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportUsersUserIdMeetings = os.getReportUsersUserIdMeetings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportWebinarsWebinarId = os.getReportWebinarsWebinarId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportWebinarsWebinarIdParticipants =
  os.getReportWebinarsWebinarIdParticipants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportWebinarsWebinarIdPolls = os.getReportWebinarsWebinarIdPolls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportWebinarsWebinarIdQa = os.getReportWebinarsWebinarIdQa.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
