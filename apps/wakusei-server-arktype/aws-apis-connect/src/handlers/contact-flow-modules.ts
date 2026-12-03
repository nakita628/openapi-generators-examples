import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateContactFlowModuleResponseSchema,
  DeleteContactFlowModuleResponseSchema,
  DescribeContactFlowModuleResponseSchema,
  TagValueSchema,
  UpdateContactFlowModuleContentResponseSchema,
  UpdateContactFlowModuleMetadataResponseSchema,
} from '../components'

export const putContactFlowModulesInstanceId = os
  .route({
    method: 'PUT',
    path: '/contact-flow-modules/{InstanceId}',
    description: 'Creates a flow module for the specified Amazon Connect instance. ',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Name: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the flow module.'),
      'Description?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The description of the flow module. '),
      Content: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 256000 || ctx.mustBe('at most 256000 characters'),
        )
        .describe('The content of the flow module.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
      'ClientToken?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
    }),
  )
  .output(CreateContactFlowModuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactFlowModulesInstanceIdContactFlowModuleId = os
  .route({
    method: 'GET',
    path: '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}',
    description: 'Describes the specified flow module.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      ContactFlowModuleId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(DescribeContactFlowModuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactFlowModulesInstanceIdContactFlowModuleId = os
  .route({
    method: 'DELETE',
    path: '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}',
    description: 'Deletes the specified flow module.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      ContactFlowModuleId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(DeleteContactFlowModuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactFlowModulesInstanceIdContactFlowModuleIdContent = os
  .route({
    method: 'POST',
    path: '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/content',
    description: 'Updates specified flow module for the specified Amazon Connect instance. ',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      ContactFlowModuleId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Content: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 256000 || ctx.mustBe('at most 256000 characters'),
        )
        .describe('The content of the flow module.'),
    }),
  )
  .output(UpdateContactFlowModuleContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactFlowModulesInstanceIdContactFlowModuleIdMetadata = os
  .route({
    method: 'POST',
    path: '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/metadata',
    description: 'Updates metadata about specified flow module.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      ContactFlowModuleId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'Name?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the flow module.'),
      'Description?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The description of the flow module.'),
      'State?': type("'ACTIVE' | 'ARCHIVED'").describe('The state of flow module.'),
    }),
  )
  .output(UpdateContactFlowModuleMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
