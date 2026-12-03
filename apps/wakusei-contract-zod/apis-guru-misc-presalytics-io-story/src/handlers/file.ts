import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFile = os.postFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFileJson = os.postFileJson.handler(async ({ input }) => { throw new Error('Not implemented') })
