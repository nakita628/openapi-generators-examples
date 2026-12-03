import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRequirementTypes = os.getRequirementTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRequirementTypesId = os.getRequirementTypesId.handler(async ({ input }) => { throw new Error('Not implemented') })
