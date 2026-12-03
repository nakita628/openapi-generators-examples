import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVariantsProductVariantId = os.getVariantsProductVariantId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVariantsProductVariantId = os.postVariantsProductVariantId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVariantsProductVariantIdDelete = os.postVariantsProductVariantIdDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
