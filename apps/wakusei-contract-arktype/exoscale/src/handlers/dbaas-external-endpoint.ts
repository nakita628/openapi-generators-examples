import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putDbaasExternalEndpointSourceServiceNameAttach =
  os.putDbaasExternalEndpointSourceServiceNameAttach.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasExternalEndpointSourceServiceNameDetach =
  os.putDbaasExternalEndpointSourceServiceNameDetach.handler(async ({ input }) => { throw new Error('Not implemented') })
