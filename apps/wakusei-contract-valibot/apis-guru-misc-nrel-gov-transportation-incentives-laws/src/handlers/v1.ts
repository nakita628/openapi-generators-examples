import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1CategoryListOutputFormat = os.getV1CategoryListOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PocsOutputFormat = os.getV1PocsOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1IdOutputFormat = os.getV1IdOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
