import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpecificationOpenapiv3 = os.getSpecificationOpenapiv3.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
