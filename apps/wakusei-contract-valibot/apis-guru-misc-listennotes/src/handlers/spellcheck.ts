import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpellcheck = os.getSpellcheck.handler(async ({ input }) => { throw new Error('Not implemented') })
