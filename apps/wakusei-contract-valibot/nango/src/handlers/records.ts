import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRecords = os.getRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRecordsPrune = os.patchRecordsPrune.handler(async ({ input }) => { throw new Error('Not implemented') })
