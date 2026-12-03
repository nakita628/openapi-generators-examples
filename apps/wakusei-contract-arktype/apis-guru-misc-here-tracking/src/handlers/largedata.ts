import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLargedataV4 = os.postLargedataV4.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLargedataV4DevicesTrackingIdMetadata =
  os.getLargedataV4DevicesTrackingIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLargedataV4Health = os.getLargedataV4Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLargedataV4Version = os.getLargedataV4Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLargedataV4DataId = os.postLargedataV4DataId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLargedataV4DataId = os.deleteLargedataV4DataId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLargedataV4DataIdData = os.getLargedataV4DataIdData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLargedataV4DataIdMetadata = os.getLargedataV4DataIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLargedataV4DataIdParts = os.getLargedataV4DataIdParts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putLargedataV4DataIdPartsPartNumber = os.putLargedataV4DataIdPartsPartNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
