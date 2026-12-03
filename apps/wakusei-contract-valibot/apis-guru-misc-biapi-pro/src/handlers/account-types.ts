import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountTypes = os.getAccountTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountTypesIdAccountType = os.getAccountTypesIdAccountType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
