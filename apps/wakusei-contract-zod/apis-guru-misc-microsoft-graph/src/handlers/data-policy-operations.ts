import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataPolicyOperations = os.getDataPolicyOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDataPolicyOperations = os.postDataPolicyOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataPolicyOperationsCount = os.getDataPolicyOperationsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataPolicyOperationsDataPolicyOperationId =
  os.getDataPolicyOperationsDataPolicyOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDataPolicyOperationsDataPolicyOperationId =
  os.deleteDataPolicyOperationsDataPolicyOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDataPolicyOperationsDataPolicyOperationId =
  os.patchDataPolicyOperationsDataPolicyOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
