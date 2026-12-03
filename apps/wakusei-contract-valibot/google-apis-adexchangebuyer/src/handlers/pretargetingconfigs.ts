import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPretargetingconfigsAccountId = os.getPretargetingconfigsAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPretargetingconfigsAccountId = os.postPretargetingconfigsAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPretargetingconfigsAccountIdConfigId =
  os.getPretargetingconfigsAccountIdConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPretargetingconfigsAccountIdConfigId =
  os.putPretargetingconfigsAccountIdConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePretargetingconfigsAccountIdConfigId =
  os.deletePretargetingconfigsAccountIdConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPretargetingconfigsAccountIdConfigId =
  os.patchPretargetingconfigsAccountIdConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
