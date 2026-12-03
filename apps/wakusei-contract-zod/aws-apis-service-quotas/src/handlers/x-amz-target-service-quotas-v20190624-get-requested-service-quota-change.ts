import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChange =
  os.postXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChange.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
