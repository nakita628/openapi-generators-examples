import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1CorporateActions = os.getV1CorporateActions.handler(async ({ input }) => { throw new Error('Not implemented') })
