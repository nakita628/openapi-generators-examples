import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MembershipSchema, PaginationSchema, PermissionSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const documentsMembershipsRouter = t.router({
  postDocumentsMemberships: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        query: v.optional(
          v.pipe(v.string(), v.description('If set, will filter the results by user name')),
        ),
        permission: v.optional(PermissionSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
          ),
          pagination: PaginationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
