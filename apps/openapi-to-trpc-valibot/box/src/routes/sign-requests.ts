import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SignRequestCreateRequestSchema,
  SignRequestSchema,
  SignRequestsSchema,
} from '../components'

const t = initTRPC.create()

export const signRequestsRouter = t.router({
  postSignRequestsSignRequestIdCancel: t.procedure
    .input(
      v.object({
        sign_request_id: v.string(),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional reason for cancelling the sign request.'),
            v.metadata({ examples: ['Project cancelled'] }),
          ),
        ),
      }),
    )
    .output(SignRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignRequestsSignRequestIdResend: t.procedure
    .input(v.object({ sign_request_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignRequestsSignRequestId: t.procedure
    .input(v.object({ sign_request_id: v.string() }))
    .output(SignRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignRequests: t.procedure
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        senders: v.optional(v.array(v.string())),
        shared_requests: v.optional(v.boolean(), false),
      }),
    )
    .output(SignRequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignRequests: t.procedure
    .input(SignRequestCreateRequestSchema)
    .output(SignRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
