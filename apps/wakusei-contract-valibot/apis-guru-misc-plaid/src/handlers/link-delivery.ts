import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLinkDeliveryCreate = os.postLinkDeliveryCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLinkDeliveryGet = os.postLinkDeliveryGet.handler(async ({ input }) => { throw new Error('Not implemented') })
