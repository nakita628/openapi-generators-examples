import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChecksumTxt = os.getChecksumTxt.handler(async ({ input }) => { throw new Error('Not implemented') })
