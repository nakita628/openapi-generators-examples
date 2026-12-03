import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSenateCommunication = os.getSenateCommunication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSenateCommunicationCongress = os.getSenateCommunicationCongress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSenateCommunicationCongressCommunicationType =
  os.getSenateCommunicationCongressCommunicationType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSenateCommunicationCongressCommunicationTypeCommunicationNumber =
  os.getSenateCommunicationCongressCommunicationTypeCommunicationNumber.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
