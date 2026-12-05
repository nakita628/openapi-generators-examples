import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSequenceServiceInfo = os.getSequenceServiceInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSequenceId = os.getSequenceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSequenceIdMetadata = os.getSequenceIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
