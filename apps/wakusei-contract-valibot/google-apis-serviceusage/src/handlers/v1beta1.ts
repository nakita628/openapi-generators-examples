import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Operations = os.getV1beta1Operations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameDisable = os.postV1beta1NameDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameEnable = os.postV1beta1NameEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentAdminOverrides = os.getV1beta1ParentAdminOverrides.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentAdminOverrides = os.postV1beta1ParentAdminOverrides.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentConsumerOverrides = os.getV1beta1ParentConsumerOverrides.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentConsumerOverrides = os.postV1beta1ParentConsumerOverrides.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentConsumerQuotaMetrics = os.getV1beta1ParentConsumerQuotaMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentConsumerQuotaMetricsImportAdminOverrides =
  os.postV1beta1ParentConsumerQuotaMetricsImportAdminOverrides.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentConsumerQuotaMetricsImportConsumerOverrides =
  os.postV1beta1ParentConsumerQuotaMetricsImportConsumerOverrides.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentServices = os.getV1beta1ParentServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentServicesBatchEnable = os.postV1beta1ParentServicesBatchEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentGenerateServiceIdentity =
  os.postV1beta1ParentGenerateServiceIdentity.handler(async ({ input }) => { throw new Error('Not implemented') })
