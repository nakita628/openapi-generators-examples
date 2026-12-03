import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetReadOnlyID = os.getGetReadOnlyID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGetReadOnlyID = os.postGetReadOnlyID.handler(async ({ input }) => { throw new Error('Not implemented') })
