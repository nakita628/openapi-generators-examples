import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVpclinks = os.getVpclinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVpclinks = os.postVpclinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVpclinksVpclinkId = os.getVpclinksVpclinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVpclinksVpclinkId = os.deleteVpclinksVpclinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchVpclinksVpclinkId = os.patchVpclinksVpclinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
