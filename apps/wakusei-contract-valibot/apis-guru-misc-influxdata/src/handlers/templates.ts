import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTemplatesApply = os.postTemplatesApply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesExport = os.postTemplatesExport.handler(async ({ input }) => { throw new Error('Not implemented') })
