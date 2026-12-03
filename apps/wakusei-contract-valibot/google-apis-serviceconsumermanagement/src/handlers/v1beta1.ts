import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentConsumerQuotaMetrics = os.getV1beta1ParentConsumerQuotaMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentConsumerQuotaMetricsImportProducerOverrides =
  os.postV1beta1ParentConsumerQuotaMetricsImportProducerOverrides.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentProducerOverrides = os.getV1beta1ParentProducerOverrides.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentProducerOverrides = os.postV1beta1ParentProducerOverrides.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
