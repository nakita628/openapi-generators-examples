import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getForms = os.getForms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormsFormName = os.getFormsFormName.handler(async ({ input }) => { throw new Error('Not implemented') })
