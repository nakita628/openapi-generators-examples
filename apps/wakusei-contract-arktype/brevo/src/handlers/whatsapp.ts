import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWhatsappSendMessage = os.postWhatsappSendMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWhatsappStatisticsEvents = os.getWhatsappStatisticsEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
