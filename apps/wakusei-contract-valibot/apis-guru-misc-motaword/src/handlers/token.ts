import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postToken = os.postToken.handler(async ({ input }) => { throw new Error('Not implemented') })
