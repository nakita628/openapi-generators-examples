import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEfileFilings = os.getEfileFilings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEfileReportsHouseSenate = os.getEfileReportsHouseSenate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEfileReportsPacParty = os.getEfileReportsPacParty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEfileReportsPresidential = os.getEfileReportsPresidential.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
