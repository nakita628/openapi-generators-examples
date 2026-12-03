import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAliasesV2 = os.getAliasesV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAliasesV2Health = os.getAliasesV2Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAliasesV2TrackingId = os.getAliasesV2TrackingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAliasesV2Version = os.getAliasesV2Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAliasesV2TrackingId = os.getAliasesV2TrackingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAliasesV2TrackingId = os.deleteAliasesV2TrackingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAliasesV2TrackingIdBatch = os.putAliasesV2TrackingIdBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAliasesV2TrackingIdType = os.getAliasesV2TrackingIdType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAliasesV2TrackingIdType = os.deleteAliasesV2TrackingIdType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAliasesV2TrackingIdTypeExternalId = os.putAliasesV2TrackingIdTypeExternalId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAliasesV2TrackingIdTypeExternalId =
  os.deleteAliasesV2TrackingIdTypeExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
