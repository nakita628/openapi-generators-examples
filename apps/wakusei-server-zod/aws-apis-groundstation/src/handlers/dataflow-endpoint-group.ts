import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DataflowEndpointGroupIdResponseSchema,
  EndpointDetailsSchema,
  GetDataflowEndpointGroupResponseSchema,
  ListDataflowEndpointGroupsResponseSchema,
  StringSchema,
} from '../components'

export const getDataflowEndpointGroup = os
  .route({
    method: 'GET',
    path: '/dataflowEndpointGroup',
    description: 'Returns a list of <code>DataflowEndpoint</code> groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9-\/+_.=]+$/)
        .min(3)
        .max(1000)
        .exactOptional(),
    }),
  )
  .output(ListDataflowEndpointGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataflowEndpointGroup = os
  .route({
    method: 'POST',
    path: '/dataflowEndpointGroup',
    description:
      '<p>Creates a <code>DataflowEndpoint</code> group containing the specified list of <code>DataflowEndpoint</code> objects.</p> <p>The <code>name</code> field in each endpoint is used in your mission profile <code>DataflowEndpointConfig</code> to specify which endpoints to use during a contact.</p> <p>When a contact uses multiple <code>DataflowEndpointConfig</code> objects, each <code>Config</code> must match a <code>DataflowEndpoint</code> in the same group.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      contactPostPassDurationSeconds: z
        .int()
        .min(120)
        .max(480)
        .meta({
          description:
            'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
        })
        .exactOptional(),
      contactPrePassDurationSeconds: z
        .int()
        .min(120)
        .max(480)
        .meta({
          description:
            'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
        })
        .exactOptional(),
      endpointDetails: z
        .array(EndpointDetailsSchema)
        .min(0)
        .max(500)
        .meta({ description: 'Endpoint details of each endpoint in the dataflow endpoint group.' }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({ description: 'Tags of a dataflow endpoint group.' })
        .exactOptional(),
    }),
  )
  .output(DataflowEndpointGroupIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataflowEndpointGroupDataflowEndpointGroupId = os
  .route({
    method: 'GET',
    path: '/dataflowEndpointGroup/{dataflowEndpointGroupId}',
    description: 'Returns the dataflow endpoint group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      dataflowEndpointGroupId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .min(1)
        .max(128),
    }),
  )
  .output(GetDataflowEndpointGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataflowEndpointGroupDataflowEndpointGroupId = os
  .route({
    method: 'DELETE',
    path: '/dataflowEndpointGroup/{dataflowEndpointGroupId}',
    description: 'Deletes a dataflow endpoint group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      dataflowEndpointGroupId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .min(1)
        .max(128),
    }),
  )
  .output(DataflowEndpointGroupIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
