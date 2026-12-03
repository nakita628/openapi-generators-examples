import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9-\/+_.=]+$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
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
    type({
      'contactPostPassDurationSeconds?': type(
        'number.integer >= 120 & number.integer <= 480',
      ).describe(
        'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
      ),
      'contactPrePassDurationSeconds?': type(
        'number.integer >= 120 & number.integer <= 480',
      ).describe(
        'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
      ),
      endpointDetails: type(type(EndpointDetailsSchema).array())
        .and(type('0 <= unknown[] <= 500'))
        .describe('Endpoint details of each endpoint in the dataflow endpoint group.'),
      'tags?': type({ '[string]': StringSchema }).describe('Tags of a dataflow endpoint group.'),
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
    type({
      dataflowEndpointGroupId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      dataflowEndpointGroupId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DataflowEndpointGroupIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
