import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGlossary = os.getGlossary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGlossary = os.postGlossary.handler(async ({ input }) => { throw new Error('Not implemented') })
