import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMetastoreV1IndexServiceAddBlock = os.postMetastoreV1IndexServiceAddBlock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMetastoreV1IndexServiceGetBlockMetadata =
  os.postMetastoreV1IndexServiceGetBlockMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
