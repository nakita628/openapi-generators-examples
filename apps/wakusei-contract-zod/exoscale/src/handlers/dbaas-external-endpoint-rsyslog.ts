import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDbaasExternalEndpointRsyslogName = os.postDbaasExternalEndpointRsyslogName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDbaasExternalEndpointRsyslogEndpointId =
  os.getDbaasExternalEndpointRsyslogEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasExternalEndpointRsyslogEndpointId =
  os.putDbaasExternalEndpointRsyslogEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasExternalEndpointRsyslogEndpointId =
  os.deleteDbaasExternalEndpointRsyslogEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
