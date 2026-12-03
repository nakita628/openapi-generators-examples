import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentBudgets = os.getV1beta1ParentBudgets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentBudgets = os.postV1beta1ParentBudgets.handler(async ({ input }) => { throw new Error('Not implemented') })
