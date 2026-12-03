import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInboundEvents = os.getInboundEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboundEventsUuid = os.getInboundEventsUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboundAttachmentsDownloadToken = os.getInboundAttachmentsDownloadToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
