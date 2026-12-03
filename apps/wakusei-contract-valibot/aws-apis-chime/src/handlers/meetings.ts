import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMeetingsMeetingIdAttendeesOperationBatchCreate =
  os.postMeetingsMeetingIdAttendeesOperationBatchCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeetingsMeetingIdAttendees = os.getMeetingsMeetingIdAttendees.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeetingsMeetingIdAttendees = os.postMeetingsMeetingIdAttendees.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeetings = os.getMeetings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeetings = os.postMeetings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeetingsMeetingIdDialOuts = os.postMeetingsMeetingIdDialOuts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeetingsMeetingIdAttendeesAttendeeId =
  os.getMeetingsMeetingIdAttendeesAttendeeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeetingsMeetingIdAttendeesAttendeeId =
  os.deleteMeetingsMeetingIdAttendeesAttendeeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeetingsMeetingId = os.getMeetingsMeetingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeetingsMeetingId = os.deleteMeetingsMeetingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeetingsMeetingIdAttendeesAttendeeIdTags =
  os.getMeetingsMeetingIdAttendeesAttendeeIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeetingsMeetingIdTags = os.getMeetingsMeetingIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeetingsMeetingIdTranscriptionOperationStart =
  os.postMeetingsMeetingIdTranscriptionOperationStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeetingsMeetingIdTranscriptionOperationStop =
  os.postMeetingsMeetingIdTranscriptionOperationStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAdd =
  os.postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeetingsMeetingIdTagsOperationAdd =
  os.postMeetingsMeetingIdTagsOperationAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDelete =
  os.postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeetingsMeetingIdTagsOperationDelete =
  os.postMeetingsMeetingIdTagsOperationDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
