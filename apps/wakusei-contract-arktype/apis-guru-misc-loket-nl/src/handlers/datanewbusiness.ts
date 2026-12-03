import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatanewbusinessFunctions = os.getDatanewbusinessFunctions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatanewbusinessToken = os.getDatanewbusinessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
