import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserCompanyItemId = os.getUserCompanyItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserCompanyItemId = os.putUserCompanyItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserCompanyUserCompanyIDName = os.getUserCompanyUserCompanyIDName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
