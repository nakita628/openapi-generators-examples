import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplate =
  os.postXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
