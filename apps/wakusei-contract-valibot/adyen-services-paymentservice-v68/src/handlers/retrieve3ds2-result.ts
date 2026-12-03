import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRetrieve3ds2Result = os.postRetrieve3ds2Result.handler(async ({ input }) => { throw new Error('Not implemented') })
