import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIndexingConfig = os.getIndexingConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIndexingConfig = os.postIndexingConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
