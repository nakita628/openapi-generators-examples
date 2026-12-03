import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRequirements = os.getRequirements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRequirementsId = os.getRequirementsId.handler(async ({ input }) => { throw new Error('Not implemented') })
