import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactFlowModulesInstanceIdContactFlowModuleId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ContactFlowModuleId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    )
    .output(DescribeContactFlowModuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactFlowModulesInstanceIdContactFlowModuleId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ContactFlowModuleId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    )
    .output(DeleteContactFlowModuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactFlowModulesInstanceIdContactFlowModuleIdContent: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactFlowModulesInstanceIdContactFlowModuleIdMetadata: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
