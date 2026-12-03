import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAirtravelMultileg = os.postAirtravelMultileg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAirtravelMultilegConfirmCarbonOffset =
  os.patchAirtravelMultilegConfirmCarbonOffset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAirtravelMultilegConfirmPayment = os.patchAirtravelMultilegConfirmPayment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAirtravelMultilegConfirmPlanting =
  os.patchAirtravelMultilegConfirmPlanting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAirtravelMultilegConfirmTransaction =
  os.patchAirtravelMultilegConfirmTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
