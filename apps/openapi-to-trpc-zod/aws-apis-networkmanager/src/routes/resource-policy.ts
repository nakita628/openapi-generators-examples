import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeleteResourcePolicyResponseSchema,
  GetResourcePolicyResponseSchema,
  PutResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcePolicyRouter = t.router({
  getResourcePolicyResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500),
      }),
    )
    .output(GetResourcePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcePolicyResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500),
        PolicyDocument: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10000000)
          .meta({ description: 'The JSON resource policy document.' }),
      }),
    )
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcePolicyResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500),
      }),
    )
    .output(DeleteResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
