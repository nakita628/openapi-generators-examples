import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrderTask = os.getOrderTask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrderTask = os.postOrderTask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrderTaskTaskId = os.getOrderTaskTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
