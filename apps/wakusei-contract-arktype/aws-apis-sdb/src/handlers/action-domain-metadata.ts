import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDomainMetadata = os.getActionDomainMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDomainMetadata = os.postActionDomainMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
