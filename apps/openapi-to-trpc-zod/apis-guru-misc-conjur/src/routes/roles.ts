import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountNameSchema,
  CountSchema,
  KindSchema,
  LimitSchema,
  OffsetSchema,
  ResourceIDSchema,
  RoleTypeSchema,
} from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRolesAccountKindIdentifier: t.procedure
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        all: z.string().exactOptional(),
        memberships: z.string().exactOptional(),
        members: z.string().exactOptional(),
        offset: OffsetSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        count: CountSchema.exactOptional(),
        search: z
          .string()
          .min(1)
          .meta({ examples: ['user'] })
          .exactOptional(),
        graph: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({})
        .meta({
          examples: [
            { created_at: '2020-12-31:12:34:56.789+00:00', id: 'myorg:user:admin', members: [] },
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRolesAccountKindIdentifier: t.procedure
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        members: z.string(),
        member: RoleTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesAccountKindIdentifier: t.procedure
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        members: z.string(),
        member: RoleTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
