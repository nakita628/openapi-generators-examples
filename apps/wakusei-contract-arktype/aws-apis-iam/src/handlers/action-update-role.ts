import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateRole = os.getActionUpdateRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateRole = os.postActionUpdateRole.handler(async ({ input }) => { throw new Error('Not implemented') })
