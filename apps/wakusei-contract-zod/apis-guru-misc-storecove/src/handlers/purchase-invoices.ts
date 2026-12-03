import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPurchaseInvoicesGuid = os.getPurchaseInvoicesGuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPurchaseInvoicesGuidPackaging = os.getPurchaseInvoicesGuidPackaging.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPurchaseInvoicesGuidPackagingPackageVersion =
  os.getPurchaseInvoicesGuidPackagingPackageVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
