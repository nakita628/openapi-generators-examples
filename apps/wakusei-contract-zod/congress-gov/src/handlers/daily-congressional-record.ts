import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDailyCongressionalRecord = os.getDailyCongressionalRecord.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDailyCongressionalRecordVolumeNumber =
  os.getDailyCongressionalRecordVolumeNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDailyCongressionalRecordVolumeNumberIssueNumber =
  os.getDailyCongressionalRecordVolumeNumberIssueNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDailyCongressionalRecordVolumeNumberIssueNumberArticles =
  os.getDailyCongressionalRecordVolumeNumberIssueNumberArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
