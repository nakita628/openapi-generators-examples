import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCouponCollections = os.getCouponCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCouponCollections = os.postCouponCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCouponCollectionsId = os.getCouponCollectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCouponCollectionsId = os.patchCouponCollectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
