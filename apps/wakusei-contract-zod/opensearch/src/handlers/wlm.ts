import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWlmQueryGroup = os.getWlmQueryGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWlmQueryGroup = os.putWlmQueryGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWlmQueryGroupName = os.getWlmQueryGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWlmQueryGroupName = os.putWlmQueryGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWlmQueryGroupName = os.deleteWlmQueryGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
