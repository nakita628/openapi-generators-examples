import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUtilsAddressesXpubXpubRoleIndex = os.getUtilsAddressesXpubXpubRoleIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUtilsTxsEvaluate = os.postUtilsTxsEvaluate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUtilsTxsEvaluateUtxos = os.postUtilsTxsEvaluateUtxos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
