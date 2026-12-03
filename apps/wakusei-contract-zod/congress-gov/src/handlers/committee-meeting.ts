import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommitteeMeeting = os.getCommitteeMeeting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeMeetingCongress = os.getCommitteeMeetingCongress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteeMeetingCongressChamber = os.getCommitteeMeetingCongressChamber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteeMeetingCongressChamberEventId =
  os.getCommitteeMeetingCongressChamberEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
