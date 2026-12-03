import { os } from '@orpc/server'
import { VmCountersSchema } from '../components'

export const getVmCounters = os
  .route({
    method: 'GET',
    path: '/vm.counters',
    summary: 'Get counters from the VM',
    successDescription: 'The VM counters',
  })
  .output(VmCountersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
