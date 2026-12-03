import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateContactFlowModuleResponseSchema,
  DeleteContactFlowModuleResponseSchema,
  DescribeContactFlowModuleResponseSchema,
  TagValueSchema,
  UpdateContactFlowModuleContentResponseSchema,
  UpdateContactFlowModuleMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const contactFlowModulesRouter = t.router({
  putContactFlowModulesInstanceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactFlowModulesInstanceIdContactFlowModuleId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowModuleId: z.string().min(1).max(256),
      }),
    )
    .output(DescribeContactFlowModuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactFlowModulesInstanceIdContactFlowModuleId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowModuleId: z.string().min(1).max(256),
      }),
    )
    .output(DeleteContactFlowModuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactFlowModulesInstanceIdContactFlowModuleIdContent: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactFlowModulesInstanceIdContactFlowModuleIdMetadata: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
