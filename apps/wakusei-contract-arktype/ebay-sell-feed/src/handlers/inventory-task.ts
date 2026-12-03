import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInventoryTask = os.getInventoryTask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInventoryTask = os.postInventoryTask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInventoryTaskTaskId = os.getInventoryTaskTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
