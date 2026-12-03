import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSingFrameF0 = os.postSingFrameF0.handler(async ({ input }) => { throw new Error('Not implemented') })
