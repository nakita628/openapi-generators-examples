import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putArchiveRule = os.putArchiveRule.handler(async ({ input }) => { throw new Error('Not implemented') })
