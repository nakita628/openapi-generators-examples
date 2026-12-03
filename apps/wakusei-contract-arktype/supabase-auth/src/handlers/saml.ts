import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSamlMetadata = os.getSamlMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSamlAcs = os.postSamlAcs.handler(async ({ input }) => { throw new Error('Not implemented') })
