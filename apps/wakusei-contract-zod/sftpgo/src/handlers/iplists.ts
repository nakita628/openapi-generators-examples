import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIplistsType = os.getIplistsType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIplistsType = os.postIplistsType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIplistsTypeIpornet = os.getIplistsTypeIpornet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIplistsTypeIpornet = os.putIplistsTypeIpornet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIplistsTypeIpornet = os.deleteIplistsTypeIpornet.handler(async ({ input }) => { throw new Error('Not implemented') })
