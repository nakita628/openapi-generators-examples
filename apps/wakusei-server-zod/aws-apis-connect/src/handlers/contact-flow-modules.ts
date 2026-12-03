import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      Name: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(127)
        .meta({ description: 'The name of the flow module.' }),
      Description: z
        .string()
        .regex(/.*\S.*/)
        .min(0)
        .max(500)
        .meta({ description: 'The description of the flow module. ' })
        .exactOptional(),
      Content: z
        .string()
        .min(1)
        .max(256000)
        .meta({ description: 'The content of the flow module.' }),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        })
        .exactOptional(),
      ClientToken: z
        .string()
        .max(500)
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        })
        .exactOptional(),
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      ContactFlowModuleId: z.string().min(1).max(256),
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      ContactFlowModuleId: z.string().min(1).max(256),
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      ContactFlowModuleId: z.string().min(1).max(256),
      Content: z
        .string()
        .min(1)
        .max(256000)
        .meta({ description: 'The content of the flow module.' }),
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      ContactFlowModuleId: z.string().min(1).max(256),
      Name: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(127)
        .meta({ description: 'The name of the flow module.' })
        .exactOptional(),
      Description: z
        .string()
        .regex(/.*\S.*/)
        .min(0)
        .max(500)
        .meta({ description: 'The description of the flow module.' })
        .exactOptional(),
      State: z
        .enum(['ACTIVE', 'ARCHIVED'])
        .meta({ description: 'The state of flow module.' })
        .exactOptional(),
    }),
  )
  .output(UpdateContactFlowModuleMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
