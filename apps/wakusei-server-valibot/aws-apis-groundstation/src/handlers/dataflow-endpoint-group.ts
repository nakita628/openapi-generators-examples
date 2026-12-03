import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
          v.minCodePoints(3),
          v.maxCodePoints(1000),
        ),
      ),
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
    v.object({
      contactPostPassDurationSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(120), v.maxValue(480)),
          v.description(
            'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
          ),
        ),
      ),
      contactPrePassDurationSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(120), v.maxValue(480)),
          v.description(
            'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
          ),
        ),
      ),
      endpointDetails: v.pipe(
        v.pipe(v.array(EndpointDetailsSchema), v.minLength(0), v.maxLength(500)),
        v.description('Endpoint details of each endpoint in the dataflow endpoint group.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description('Tags of a dataflow endpoint group.'),
        ),
      ),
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
    v.object({
      dataflowEndpointGroupId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      dataflowEndpointGroupId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .output(DataflowEndpointGroupIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
