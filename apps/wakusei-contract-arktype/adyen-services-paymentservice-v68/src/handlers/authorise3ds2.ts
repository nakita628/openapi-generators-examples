import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthorise3ds2 = os.postAuthorise3ds2.handler(async ({ input }) => { throw new Error('Not implemented') })
