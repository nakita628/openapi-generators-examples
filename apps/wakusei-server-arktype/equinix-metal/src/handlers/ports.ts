import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PortConvertLayer3InputRequestIpsInnerSchema,
  PortSchema,
  PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema,
  PortVlanAssignmentBatchListSchema,
  PortVlanAssignmentBatchSchema,
  PortVlanAssignmentListSchema,
  PortVlanAssignmentSchema,
} from '../components'

export const getPortsId = os
  .route({
    method: 'GET',
    path: '/ports/{id}',
    tags: ['Ports'],
    summary: 'Retrieve a port',
    description: 'Returns a port',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortsIdAssign = os
  .route({
    method: 'POST',
    path: '/ports/{id}/assign',
    tags: ['Ports'],
    summary: 'Assign a port to virtual network',
    description: 'Assign a hardware port to a virtual network.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'vnid?': type('string').describe(
        'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
      ),
    }),
  )
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortsIdBond = os
  .route({
    method: 'POST',
    path: '/ports/{id}/bond',
    tags: ['Ports'],
    summary: 'Enabling bonding',
    description: 'Enabling bonding for one or all ports',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'bulk_enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortsIdConvertLayer2 = os
  .route({
    method: 'POST',
    path: '/ports/{id}/convert/layer-2',
    tags: ['Ports'],
    summary: 'Convert to Layer 2',
    description: 'Converts a bond port to Layer 2. IP assignments of the port will be removed.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'vnid?': type('string').describe(
        'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
      ),
    }),
  )
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortsIdConvertLayer3 = os
  .route({
    method: 'POST',
    path: '/ports/{id}/convert/layer-3',
    tags: ['Ports'],
    summary: 'Convert to Layer 3',
    description: 'Converts a bond port to Layer 3. VLANs must first be unassigned.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'request_ips?': type(PortConvertLayer3InputRequestIpsInnerSchema).array(),
    }),
  )
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortsIdDisbond = os
  .route({
    method: 'POST',
    path: '/ports/{id}/disbond',
    tags: ['Ports'],
    summary: 'Disabling bonding',
    description: 'Disabling bonding for one or all ports',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'bulk_disable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortsIdNativeVlan = os
  .route({
    method: 'POST',
    path: '/ports/{id}/native-vlan',
    tags: ['Ports'],
    summary: 'Assign a native VLAN',
    description:
      'Sets a virtual network on this port as a "native VLAN". The VLAN must have already been assigned using the using the "Assign a port to a virtual network" operation.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      vnid: type('string'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePortsIdNativeVlan = os
  .route({
    method: 'DELETE',
    path: '/ports/{id}/native-vlan',
    tags: ['Ports'],
    summary: 'Remove native VLAN',
    description: 'Removes the native VLAN from this port',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortsIdUnassign = os
  .route({
    method: 'POST',
    path: '/ports/{id}/unassign',
    tags: ['Ports'],
    summary: 'Unassign a port',
    description: 'Unassign a port for a hardware.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'vnid?': type('string').describe(
        'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
      ),
    }),
  )
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortsIdVlanAssignments = os
  .route({
    method: 'GET',
    path: '/ports/{id}/vlan-assignments',
    tags: ['Ports'],
    summary: 'List Current VLAN assignments for a port',
    description:
      "Show the port's current VLAN assignments, including if this VLAN is set as native, and the current state of the assignment (ex. 'assigned' or 'unassigning')",
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(PortVlanAssignmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortsIdVlanAssignmentsAssignmentId = os
  .route({
    method: 'GET',
    path: '/ports/{id}/vlan-assignments/{assignment_id}',
    tags: ['Ports'],
    summary: "Show a particular Port VLAN assignment's details",
    description:
      'Show the details of a specific Port-VLAN assignment, including the current state and if the VLAN is set as native.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      assignment_id: type('string.uuid'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(PortVlanAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortsIdVlanAssignmentsBatches = os
  .route({
    method: 'GET',
    path: '/ports/{id}/vlan-assignments/batches',
    tags: ['Ports'],
    summary: 'List the VLAN Assignment Batches for a port',
    description:
      "Show all the VLAN assignment batches that have been created for managing this port's VLAN assignments",
    successDescription: 'ok',
  })
  .input(type({ id: type('string.uuid') }))
  .output(PortVlanAssignmentBatchListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortsIdVlanAssignmentsBatches = os
  .route({
    method: 'POST',
    path: '/ports/{id}/vlan-assignments/batches',
    tags: ['Ports'],
    summary: 'Create a new Port-VLAN Assignment management batch',
    description:
      'Create a new asynchronous batch request which handles adding and/or removing the VLANs to which the port is assigned.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'vlan_assignments?': type(
        PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema,
      ).array(),
    }),
  )
  .output(PortVlanAssignmentBatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortsIdVlanAssignmentsBatchesBatchId = os
  .route({
    method: 'GET',
    path: '/ports/{id}/vlan-assignments/batches/{batch_id}',
    tags: ['Ports'],
    summary: "Retrieve a VLAN Assignment Batch's details",
    description:
      'Returns the details of an existing Port-VLAN Assignment batch, including the list of VLANs to assign or unassign, and the current state of the batch.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      batch_id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(PortVlanAssignmentBatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
