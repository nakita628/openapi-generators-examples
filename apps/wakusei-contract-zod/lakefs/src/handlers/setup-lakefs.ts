import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSetupLakefs = os.getSetupLakefs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSetupLakefs = os.postSetupLakefs.handler(async ({ input }) => { throw new Error('Not implemented') })
