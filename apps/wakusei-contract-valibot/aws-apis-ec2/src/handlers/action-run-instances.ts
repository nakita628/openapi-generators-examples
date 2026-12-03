import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRunInstances = os.getActionRunInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRunInstances = os.postActionRunInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
