import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccessRequestSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const accessRequestsApproveRouter = t.router({
  postAccessRequestsApprove: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the access request.'),
        ),
        permission: v.pipe(
          v.optional(v.picklist(['read', 'read_write', 'admin']), 'read'),
          v.description('The permission to grant the requesting user.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
