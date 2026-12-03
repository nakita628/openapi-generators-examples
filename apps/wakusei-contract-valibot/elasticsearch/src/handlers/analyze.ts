import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnalyze = os.getAnalyze.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalyze = os.postAnalyze.handler(async ({ input }) => { throw new Error('Not implemented') })
