import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActionNameTypeSchema,
  ContextEntrySchema,
  PolicyDocumentTypeSchema,
  ResourceNameTypeSchema,
} from '../components'

const t = initTRPC.create()

export const ActionSimulateCustomPolicyRouter = t.router({
  getActionSimulateCustomPolicy: t.procedure
    .input(
      z.object({
        PolicyInputList: z.array(PolicyDocumentTypeSchema),
        PermissionsBoundaryPolicyInputList: z.array(PolicyDocumentTypeSchema).exactOptional(),
        ActionNames: z.array(ActionNameTypeSchema),
        ResourceArns: z.array(ResourceNameTypeSchema).exactOptional(),
        ResourcePolicy: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(131072)
          .exactOptional(),
        ResourceOwner: z.string().min(1).max(2048).exactOptional(),
        CallerArn: z.string().min(1).max(2048).exactOptional(),
        ContextEntries: z.array(ContextEntrySchema).exactOptional(),
        ResourceHandlingOption: z.string().min(1).max(64).exactOptional(),
        MaxItems: z.int().min(1).max(1000).exactOptional(),
        Marker: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(320)
          .exactOptional(),
        Action: z.literal('SimulateCustomPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSimulateCustomPolicy: t.procedure
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('SimulateCustomPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
