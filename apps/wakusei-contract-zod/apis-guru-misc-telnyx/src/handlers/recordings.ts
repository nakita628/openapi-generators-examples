import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRecordings = os.getRecordings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecordingsId = os.getRecordingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
