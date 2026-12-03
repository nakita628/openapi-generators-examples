import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBoundCongressionalRecord = os.getBoundCongressionalRecord.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBoundCongressionalRecordYear = os.getBoundCongressionalRecordYear.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBoundCongressionalRecordYearMonth = os.getBoundCongressionalRecordYearMonth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBoundCongressionalRecordYearMonthDay =
  os.getBoundCongressionalRecordYearMonthDay.handler(async ({ input }) => { throw new Error('Not implemented') })
