import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postExtract = os.postExtract.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExtractId = os.getExtractId.handler(async ({ input }) => { throw new Error('Not implemented') })
