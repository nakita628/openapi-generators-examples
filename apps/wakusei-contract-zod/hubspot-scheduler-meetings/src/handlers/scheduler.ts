import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postScheduler202609MeetingsCalendar = os.postScheduler202609MeetingsCalendar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScheduler202609MeetingsMeetingLinks =
  os.getScheduler202609MeetingsMeetingLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScheduler202609MeetingsMeetingLinksBook =
  os.postScheduler202609MeetingsMeetingLinksBook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlug =
  os.getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScheduler202609MeetingsMeetingLinksBookSlug =
  os.getScheduler202609MeetingsMeetingLinksBookSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
