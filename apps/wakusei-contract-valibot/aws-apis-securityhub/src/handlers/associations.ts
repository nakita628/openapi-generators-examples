import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAssociationsBatchGet = os.postAssociationsBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAssociations = os.patchAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
