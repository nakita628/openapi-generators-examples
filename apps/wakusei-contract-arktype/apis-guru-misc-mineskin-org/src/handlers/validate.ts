import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getValidateNameName = os.getValidateNameName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getValidateUuidUuid = os.getValidateUuidUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
