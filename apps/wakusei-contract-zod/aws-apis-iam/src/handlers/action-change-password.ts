import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionChangePassword = os.getActionChangePassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionChangePassword = os.postActionChangePassword.handler(async ({ input }) => { throw new Error('Not implemented') })
