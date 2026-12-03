import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1PaymentLinks = os.getV1PaymentLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentLinks = os.postV1PaymentLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentLinksLinkId = os.getV1PaymentLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1PaymentLinksLinkId = os.putV1PaymentLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
