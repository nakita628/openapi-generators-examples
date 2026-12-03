import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOauthV2Access = os.getOauthV2Access.handler(async ({ input }) => { throw new Error('Not implemented') })
