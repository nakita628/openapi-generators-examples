import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateContactFlowResponseSchema,
  DeleteContactFlowResponseSchema,
  DescribeContactFlowResponseSchema,
  TagValueSchema,
  UpdateContactFlowContentResponseSchema,
  UpdateContactFlowMetadataResponseSchema,
  UpdateContactFlowNameResponseSchema,
} from '../components'

const t = initTRPC.create()

export const contactFlowsRouter = t.router({
  putContactFlowsInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z.string().min(1).meta({ description: 'The name of the flow.' }),
        Type: z
          .enum([
            'CONTACT_FLOW',
            'CUSTOMER_QUEUE',
            'CUSTOMER_HOLD',
            'CUSTOMER_WHISPER',
            'AGENT_HOLD',
            'AGENT_WHISPER',
            'OUTBOUND_WHISPER',
            'AGENT_TRANSFER',
            'QUEUE_TRANSFER',
          ])
          .meta({
            description:
              'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
          }),
        Description: z
          .string()
          .meta({ description: 'The description of the flow. ' })
          .exactOptional(),
        Content: z.string().meta({ description: 'The content of the flow. ' }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateContactFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactFlowsInstanceIdContactFlowId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100), ContactFlowId: z.string().max(500) }))
    .output(DescribeContactFlowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactFlowsInstanceIdContactFlowId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100), ContactFlowId: z.string().max(500) }))
    .output(DeleteContactFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactFlowsInstanceIdContactFlowIdContent: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowId: z.string().max(500),
        Content: z
          .string()
          .meta({
            description:
              'The JSON string that represents flow\'s content. For an example, see <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html">Example contact flow in Amazon Connect Flow language</a>. ',
          }),
      }),
    )
    .output(UpdateContactFlowContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactFlowsInstanceIdContactFlowIdMetadata: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowId: z.string().max(500),
        Name: z.string().min(1).meta({ description: 'The name of the flow.' }).exactOptional(),
        Description: z
          .string()
          .meta({ description: 'The description of the flow.' })
          .exactOptional(),
        ContactFlowState: z
          .enum(['ACTIVE', 'ARCHIVED'])
          .meta({ description: 'The state of flow.' })
          .exactOptional(),
      }),
    )
    .output(UpdateContactFlowMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactFlowsInstanceIdContactFlowIdName: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowId: z.string().max(500),
        Name: z.string().min(1).meta({ description: 'The name of the flow.' }).exactOptional(),
        Description: z
          .string()
          .meta({ description: 'The description of the flow.' })
          .exactOptional(),
      }),
    )
    .output(UpdateContactFlowNameResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
