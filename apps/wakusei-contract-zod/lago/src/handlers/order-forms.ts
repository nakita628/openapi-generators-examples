import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrderForms = os.getOrderForms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrderFormsLagoId = os.getOrderFormsLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrderFormsLagoIdMarkAsSigned = os.postOrderFormsLagoIdMarkAsSigned.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrderFormsLagoIdVoid = os.postOrderFormsLagoIdVoid.handler(async ({ input }) => { throw new Error('Not implemented') })
