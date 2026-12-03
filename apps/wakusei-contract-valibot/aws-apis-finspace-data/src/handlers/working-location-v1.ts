import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWorkingLocationV1 = os.postWorkingLocationV1.handler(async ({ input }) => { throw new Error('Not implemented') })
