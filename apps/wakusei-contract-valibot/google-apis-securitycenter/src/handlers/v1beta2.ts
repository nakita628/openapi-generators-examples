import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta2Name = os.getV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta2Name = os.patchV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2NameCalculate = os.getV1beta2NameCalculate.handler(async ({ input }) => { throw new Error('Not implemented') })
