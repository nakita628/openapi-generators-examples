import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistory =
  os.postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistory.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
