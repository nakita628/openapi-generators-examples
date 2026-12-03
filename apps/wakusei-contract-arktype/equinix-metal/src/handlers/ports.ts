import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPortsId = os.getPortsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortsIdAssign = os.postPortsIdAssign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortsIdBond = os.postPortsIdBond.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortsIdConvertLayer2 = os.postPortsIdConvertLayer2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortsIdConvertLayer3 = os.postPortsIdConvertLayer3.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortsIdDisbond = os.postPortsIdDisbond.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortsIdNativeVlan = os.postPortsIdNativeVlan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePortsIdNativeVlan = os.deletePortsIdNativeVlan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortsIdUnassign = os.postPortsIdUnassign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPortsIdVlanAssignments = os.getPortsIdVlanAssignments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPortsIdVlanAssignmentsAssignmentId =
  os.getPortsIdVlanAssignmentsAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPortsIdVlanAssignmentsBatches = os.getPortsIdVlanAssignmentsBatches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPortsIdVlanAssignmentsBatches = os.postPortsIdVlanAssignmentsBatches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPortsIdVlanAssignmentsBatchesBatchId =
  os.getPortsIdVlanAssignmentsBatchesBatchId.handler(async ({ input }) => { throw new Error('Not implemented') })
