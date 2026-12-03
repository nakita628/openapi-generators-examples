import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(127)),
        v.description('The name of the flow module.'),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('The description of the flow module. '),
        ),
      ),
      Content: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256000)),
        v.description('The content of the flow module.'),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ),
      ClientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ContactFlowModuleId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ContactFlowModuleId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ContactFlowModuleId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      Content: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256000)),
        v.description('The content of the flow module.'),
      ),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ContactFlowModuleId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The name of the flow module.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('The description of the flow module.'),
        ),
      ),
      State: v.optional(
        v.pipe(v.picklist(['ACTIVE', 'ARCHIVED']), v.description('The state of flow module.')),
      ),
    }),
  )
  .output(UpdateContactFlowModuleMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
