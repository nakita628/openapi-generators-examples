import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeleteResourcePolicyResponseSchema,
  GetResourcePolicyResponseSchema,
  PutResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcePolicyRouter = t.router({
  getResourcePolicyResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(1500),
        ),
      }),
    )
    .output(GetResourcePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcePolicyResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(1500),
        ),
        PolicyDocument: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10000000)),
          v.description('The JSON resource policy document.'),
        ),
      }),
    )
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcePolicyResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(1500),
        ),
      }),
    )
    .output(DeleteResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
