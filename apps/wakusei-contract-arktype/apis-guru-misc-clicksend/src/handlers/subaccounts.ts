import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubaccounts = os.getSubaccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubaccounts = os.postSubaccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubaccountsSubaccountId = os.getSubaccountsSubaccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSubaccountsSubaccountId = os.putSubaccountsSubaccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSubaccountsSubaccountId = os.deleteSubaccountsSubaccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSubaccountsSubaccountIdRegenApiKey =
  os.putSubaccountsSubaccountIdRegenApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
