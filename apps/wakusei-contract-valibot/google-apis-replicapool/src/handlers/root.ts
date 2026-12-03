import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjectNameZonesZonePools = os.getProjectNameZonesZonePools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProjectNameZonesZonePools = os.postProjectNameZonesZonePools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectNameZonesZonePoolsPoolName = os.getProjectNameZonesZonePoolsPoolName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProjectNameZonesZonePoolsPoolName =
  os.postProjectNameZonesZonePoolsPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectNameZonesZonePoolsPoolNameReplicas =
  os.getProjectNameZonesZonePoolsPoolNameReplicas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectNameZonesZonePoolsPoolNameReplicasReplicaName =
  os.getProjectNameZonesZonePoolsPoolNameReplicasReplicaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectNameZonesZonePoolsPoolNameReplicasReplicaName =
  os.postProjectNameZonesZonePoolsPoolNameReplicasReplicaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestart =
  os.postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestart.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postProjectNameZonesZonePoolsPoolNameResize =
  os.postProjectNameZonesZonePoolsPoolNameResize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectNameZonesZonePoolsPoolNameUpdateTemplate =
  os.postProjectNameZonesZonePoolsPoolNameUpdateTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
