import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTopicsSearch = os.getTopicsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
