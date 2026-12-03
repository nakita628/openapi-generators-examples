import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplate =
  os.postXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
