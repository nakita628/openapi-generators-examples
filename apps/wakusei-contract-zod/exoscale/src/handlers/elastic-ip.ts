import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getElasticIp = os.getElasticIp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postElasticIp = os.postElasticIp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteElasticIpIdField = os.deleteElasticIpIdField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putElasticIpIdDetach = os.putElasticIpIdDetach.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putElasticIpIdAttach = os.putElasticIpIdAttach.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getElasticIpId = os.getElasticIpId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putElasticIpId = os.putElasticIpId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteElasticIpId = os.deleteElasticIpId.handler(async ({ input }) => { throw new Error('Not implemented') })
