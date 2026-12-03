import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSenders = os.getSenders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSenders = os.postSenders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSendersDomains = os.getSendersDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSendersDomains = os.postSendersDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSendersDomainsDomainName = os.getSendersDomainsDomainName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSendersDomainsDomainName = os.deleteSendersDomainsDomainName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSendersDomainsDomainNameAuthenticate =
  os.putSendersDomainsDomainNameAuthenticate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSendersIps = os.getSendersIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSendersSenderId = os.putSendersSenderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSendersSenderId = os.deleteSendersSenderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSendersSenderIdIps = os.getSendersSenderIdIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSendersSenderIdValidate = os.putSendersSenderIdValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
