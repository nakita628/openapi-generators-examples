import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpecsCarAutoComplete = os.getSpecsCarAutoComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpecsCarTerms = os.getSpecsCarTerms.handler(async ({ input }) => { throw new Error('Not implemented') })
