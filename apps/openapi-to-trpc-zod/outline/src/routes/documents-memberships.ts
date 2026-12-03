import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MembershipSchema, PaginationSchema, PermissionSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const documentsMembershipsRouter = t.router({
  postDocumentsMemberships: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        query: z
          .string()
          .meta({ description: 'If set, will filter the results by user name' })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            users: z.array(UserSchema).exactOptional(),
            memberships: z.array(MembershipSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
