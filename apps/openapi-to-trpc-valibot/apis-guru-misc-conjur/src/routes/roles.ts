import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        all: v.optional(v.string()),
        memberships: v.optional(v.string()),
        members: v.optional(v.string()),
        offset: v.optional(OffsetSchema),
        limit: v.optional(LimitSchema),
        count: v.optional(CountSchema),
        search: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['user'] })),
        ),
        graph: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
      }),
    )
    .output(
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            { created_at: '2020-12-31:12:34:56.789+00:00', id: 'myorg:user:admin', members: [] },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRolesAccountKindIdentifier: t.procedure
    .input(
      v.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        members: v.string(),
        member: RoleTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesAccountKindIdentifier: t.procedure
    .input(
      v.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        members: v.string(),
        member: RoleTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
