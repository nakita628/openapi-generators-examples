import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          kind: KindSchema,
          identifier: ResourceIDSchema,
          all: Schema.optionalKey(Schema.String),
          memberships: Schema.optionalKey(Schema.String),
          members: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(OffsetSchema),
          limit: Schema.optionalKey(LimitSchema),
          count: Schema.optionalKey(CountSchema),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ jsonSchemaExamples: ['user'] }),
          ),
          graph: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          kind: KindSchema,
          identifier: ResourceIDSchema,
          members: Schema.String,
          member: RoleTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesAccountKindIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          kind: KindSchema,
          identifier: ResourceIDSchema,
          members: Schema.String,
          member: RoleTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
