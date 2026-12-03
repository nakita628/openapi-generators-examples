import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScaAssociations = os.getScaAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScaAssociations = os.deleteScaAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchScaAssociations = os.patchScaAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
