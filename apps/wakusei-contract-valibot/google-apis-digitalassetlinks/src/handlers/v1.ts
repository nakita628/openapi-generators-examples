import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1AssetlinksBulkCheck = os.postV1AssetlinksBulkCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AssetlinksCheck = os.getV1AssetlinksCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1StatementsList = os.getV1StatementsList.handler(async ({ input }) => { throw new Error('Not implemented') })
