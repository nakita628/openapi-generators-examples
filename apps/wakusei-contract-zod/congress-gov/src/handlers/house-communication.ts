import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHouseCommunication = os.getHouseCommunication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHouseCommunicationCongress = os.getHouseCommunicationCongress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHouseCommunicationCongressCommunicationType =
  os.getHouseCommunicationCongressCommunicationType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHouseCommunicationCongressCommunicationTypeCommunicationNumber =
  os.getHouseCommunicationCongressCommunicationTypeCommunicationNumber.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
