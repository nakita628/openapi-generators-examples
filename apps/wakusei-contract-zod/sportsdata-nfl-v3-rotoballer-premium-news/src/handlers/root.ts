import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatRotoBallerPremiumNews = os.getFormatRotoBallerPremiumNews.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatRotoBallerPremiumNewsByDateDate =
  os.getFormatRotoBallerPremiumNewsByDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatRotoBallerPremiumNewsByPlayerIDPlayerid =
  os.getFormatRotoBallerPremiumNewsByPlayerIDPlayerid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatRotoBallerPremiumNewsByTeamTeam =
  os.getFormatRotoBallerPremiumNewsByTeamTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
