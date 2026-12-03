import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putHoursOfOperationsInstanceId = os.putHoursOfOperationsInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHoursOfOperationsInstanceIdHoursOfOperationId =
  os.getHoursOfOperationsInstanceIdHoursOfOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHoursOfOperationsInstanceIdHoursOfOperationId =
  os.postHoursOfOperationsInstanceIdHoursOfOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteHoursOfOperationsInstanceIdHoursOfOperationId =
  os.deleteHoursOfOperationsInstanceIdHoursOfOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
