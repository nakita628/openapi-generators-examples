import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1p7beta1Name = os.getV1p7beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1p7beta1ParentExportAssets = os.postV1p7beta1ParentExportAssets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
