import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInvoices = os.getInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvoices = os.postInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesTemplates = os.getInvoicesTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInvoicesId = os.getInvoicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInvoicesId = os.putInvoicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInvoicesIdCancel = os.putInvoicesIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInvoicesIdUncancel = os.putInvoicesIdUncancel.handler(async ({ input }) => { throw new Error('Not implemented') })
