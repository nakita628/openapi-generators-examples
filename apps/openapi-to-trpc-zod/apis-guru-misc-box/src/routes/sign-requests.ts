import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SignRequestCreateRequestSchema,
  SignRequestSchema,
  SignRequestsSchema,
} from '../components'

const t = initTRPC.create()

export const signRequestsRouter = t.router({
  getSignRequests: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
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
  getSignRequestsSignRequestId: t.procedure
    .input(z.object({ sign_request_id: z.string() }))
    .output(SignRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignRequestsSignRequestIdCancel: t.procedure
    .input(z.object({ sign_request_id: z.string() }))
    .output(SignRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignRequestsSignRequestIdResend: t.procedure
    .input(z.object({ sign_request_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
