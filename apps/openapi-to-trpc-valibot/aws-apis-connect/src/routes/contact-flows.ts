import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The name of the flow.'),
        ),
        Type: v.pipe(
          v.picklist([
            'CONTACT_FLOW',
            'CUSTOMER_QUEUE',
            'CUSTOMER_HOLD',
            'CUSTOMER_WHISPER',
            'AGENT_HOLD',
            'AGENT_WHISPER',
            'OUTBOUND_WHISPER',
            'AGENT_TRANSFER',
            'QUEUE_TRANSFER',
          ]),
          v.description(
            'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
          ),
        ),
        Description: v.optional(v.pipe(v.string(), v.description('The description of the flow. '))),
        Content: v.pipe(v.string(), v.description('The content of the flow. ')),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
      }),
    )
    .output(CreateContactFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactFlowsInstanceIdContactFlowId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ContactFlowId: v.pipe(v.string(), v.maxCodePoints(500)),
      }),
    )
    .output(DescribeContactFlowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactFlowsInstanceIdContactFlowId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ContactFlowId: v.pipe(v.string(), v.maxCodePoints(500)),
      }),
    )
    .output(DeleteContactFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactFlowsInstanceIdContactFlowIdContent: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ContactFlowId: v.pipe(v.string(), v.maxCodePoints(500)),
        Content: v.pipe(
          v.string(),
          v.description(
            'The JSON string that represents flow\'s content. For an example, see <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html">Example contact flow in Amazon Connect Flow language</a>. ',
          ),
        ),
      }),
    )
    .output(UpdateContactFlowContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactFlowsInstanceIdContactFlowIdMetadata: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ContactFlowId: v.pipe(v.string(), v.maxCodePoints(500)),
        Name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The name of the flow.')),
        ),
        Description: v.optional(v.pipe(v.string(), v.description('The description of the flow.'))),
        ContactFlowState: v.optional(
          v.pipe(v.picklist(['ACTIVE', 'ARCHIVED']), v.description('The state of flow.')),
        ),
      }),
    )
    .output(UpdateContactFlowMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactFlowsInstanceIdContactFlowIdName: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ContactFlowId: v.pipe(v.string(), v.maxCodePoints(500)),
        Name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The name of the flow.')),
        ),
        Description: v.optional(v.pipe(v.string(), v.description('The description of the flow.'))),
      }),
    )
    .output(UpdateContactFlowNameResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
