import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInputs = os.getInputs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInputs = os.postInputs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInputsInputName = os.getInputsInputName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInputsInputName = os.putInputsInputName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInputsInputName = os.deleteInputsInputName.handler(async ({ input }) => { throw new Error('Not implemented') })
