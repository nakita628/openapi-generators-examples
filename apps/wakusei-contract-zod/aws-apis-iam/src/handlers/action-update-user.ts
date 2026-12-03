import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateUser = os.getActionUpdateUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateUser = os.postActionUpdateUser.handler(async ({ input }) => { throw new Error('Not implemented') })
