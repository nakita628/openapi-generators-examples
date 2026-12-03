import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountNumbers = os.getAccountNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountNumbers = os.postAccountNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountNumbersAccountNumberId = os.getAccountNumbersAccountNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountNumbersAccountNumberId = os.patchAccountNumbersAccountNumberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
