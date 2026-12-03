import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplate =
  os.postXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
