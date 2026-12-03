import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthKeyIdSchema,
  AuthKeySchema,
  DateRestSearchFilterSchema,
  IsReadOnlySchema,
  LimitSearchFilterSchema,
  OrganisationIdSchema,
  PageSearchFilterSchema,
  UUIDSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const authKeysRouter = t.router({
  getAuthKeys: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            AuthKey: Schema.optionalKey(AuthKeySchema),
            User: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(UserIdSchema),
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(PageSearchFilterSchema),
          limit: Schema.optionalKey(LimitSearchFilterSchema),
          id: Schema.optionalKey(AuthKeyIdSchema),
          uuid: Schema.optionalKey(UUIDSchema),
          authkey_start: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search term matching the first 4 characters of the authkey',
            }),
          ),
          authkey_end: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search term matching the last 4 characters of the authkey',
            }),
          ),
          created: Schema.optionalKey(DateRestSearchFilterSchema),
          expiration: Schema.optionalKey(DateRestSearchFilterSchema),
          read_only: Schema.optionalKey(IsReadOnlySchema),
          user_id: Schema.optionalKey(UserIdSchema),
          comment: Schema.optionalKey(Schema.String),
          allowed_ips: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Stringified JSON array of the IP addresses.',
              jsonSchemaExamples: ['["127.0.0.1","127.0.0.2"]'],
            }),
          ),
          last_used: Schema.optionalKey(DateRestSearchFilterSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            AuthKey: Schema.optionalKey(AuthKeySchema),
            User: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(UserIdSchema),
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeysAddUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          uuid: Schema.optionalKey(UUIDSchema),
          read_only: Schema.optionalKey(IsReadOnlySchema),
          user_id: Schema.optionalKey(UserIdSchema),
          comment: Schema.optionalKey(Schema.String),
          allowed_ips: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.annotate({
                  description: 'IP address',
                  jsonSchemaExamples: ['127.0.0.1'],
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ AuthKey: Schema.optionalKey(AuthKeySchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthKeysViewAuthKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AuthKey: Schema.optionalKey(AuthKeySchema),
          User: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(UserIdSchema),
              org_id: Schema.optionalKey(Schema.NullOr(OrganisationIdSchema)),
              email: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeysEditAuthKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]),
          read_only: Schema.optionalKey(IsReadOnlySchema),
          comment: Schema.optionalKey(Schema.String),
          allowed_ips: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.annotate({
                  description: 'IP address',
                  jsonSchemaExamples: ['127.0.0.1'],
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AuthKey: Schema.optionalKey(AuthKeySchema),
          User: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(UserIdSchema),
              org_id: Schema.optionalKey(Schema.NullOr(OrganisationIdSchema)),
              email: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthKeysDeleteAuthKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['AuthKey deleted.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['AuthKey deleted.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/auth_keys/delete/1234'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
