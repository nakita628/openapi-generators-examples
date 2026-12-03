import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Name = os.getV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2Name = os.putV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Name = os.deleteV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Parent = os.getV2Parent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Parent = os.postV2Parent.handler(async ({ input }) => { throw new Error('Not implemented') })
