import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPaymentLinks = os.postPaymentLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentLinksLinkId = os.getPaymentLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPaymentLinksLinkId = os.patchPaymentLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
