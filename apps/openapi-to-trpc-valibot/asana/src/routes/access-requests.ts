import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccessRequestCreateRequestSchema,
  AccessRequestResponseSchema,
  EmptyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accessRequestsRouter = t.router({
  getAccessRequests: t.procedure
    .input(
      v.object({
        target: v.string(),
        user: v.optional(v.string()),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist(['approval_status', 'message', 'requester', 'requester.name', 'target']),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(AccessRequestResponseSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequests: t.procedure
    .input(v.partial(v.object({ data: AccessRequestCreateRequestSchema })))
    .output(v.partial(v.object({ data: AccessRequestResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequestsAccessRequestGidApprove: t.procedure
    .input(v.object({ access_request_gid: v.string() }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequestsAccessRequestGidReject: t.procedure
    .input(v.object({ access_request_gid: v.string() }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
