import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMarketingEmailCampaigns202609SingleSend =
  os.postMarketingEmailCampaigns202609SingleSend.handler(async ({ input }) => { throw new Error('Not implemented') })
