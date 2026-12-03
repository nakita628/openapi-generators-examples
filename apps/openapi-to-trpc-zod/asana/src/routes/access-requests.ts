import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessRequestCreateRequestSchema,
  AccessRequestResponseSchema,
  EmptyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accessRequestsRouter = t.router({
  getAccessRequests: t.procedure
    .input(
      z.object({
        target: z.string(),
        user: z.string().exactOptional(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(z.enum(['approval_status', 'message', 'requester', 'requester.name', 'target']))
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(AccessRequestResponseSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequests: t.procedure
    .input(z.object({ data: AccessRequestCreateRequestSchema.exactOptional() }))
    .output(z.object({ data: AccessRequestResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequestsAccessRequestGidApprove: t.procedure
    .input(z.object({ access_request_gid: z.string() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequestsAccessRequestGidReject: t.procedure
    .input(z.object({ access_request_gid: z.string() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
