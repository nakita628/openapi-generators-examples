import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSipMediaApplications = os.getSipMediaApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSipMediaApplications = os.postSipMediaApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSipMediaApplicationsSipMediaApplicationIdCalls =
  os.postSipMediaApplicationsSipMediaApplicationIdCalls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSipMediaApplicationsSipMediaApplicationId =
  os.getSipMediaApplicationsSipMediaApplicationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSipMediaApplicationsSipMediaApplicationId =
  os.putSipMediaApplicationsSipMediaApplicationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSipMediaApplicationsSipMediaApplicationId =
  os.deleteSipMediaApplicationsSipMediaApplicationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration =
  os.getSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration =
  os.putSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSipMediaApplicationsSipMediaApplicationIdCallsTransactionId =
  os.postSipMediaApplicationsSipMediaApplicationIdCallsTransactionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
