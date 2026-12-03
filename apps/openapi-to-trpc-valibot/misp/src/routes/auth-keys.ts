import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.array(
        v.partial(
          v.object({
            AuthKey: AuthKeySchema,
            User: v.partial(v.object({ id: UserIdSchema, email: v.pipe(v.string(), v.email()) })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeys: t.procedure
    .input(
      v.partial(
        v.object({
          page: PageSearchFilterSchema,
          limit: LimitSearchFilterSchema,
          id: AuthKeyIdSchema,
          uuid: UUIDSchema,
          authkey_start: v.pipe(
            v.string(),
            v.description('Search term matching the first 4 characters of the authkey'),
          ),
          authkey_end: v.pipe(
            v.string(),
            v.description('Search term matching the last 4 characters of the authkey'),
          ),
          created: DateRestSearchFilterSchema,
          expiration: DateRestSearchFilterSchema,
          read_only: IsReadOnlySchema,
          user_id: UserIdSchema,
          comment: v.string(),
          allowed_ips: v.pipe(
            v.string(),
            v.description('Stringified JSON array of the IP addresses.'),
            v.metadata({ examples: ['["127.0.0.1","127.0.0.2"]'] }),
          ),
          last_used: DateRestSearchFilterSchema,
        }),
      ),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            AuthKey: AuthKeySchema,
            User: v.partial(v.object({ id: UserIdSchema, email: v.pipe(v.string(), v.email()) })),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeysAddUserId: t.procedure
    .input(
      v.object({
        userId: UserIdSchema,
        uuid: v.optional(UUIDSchema),
        read_only: v.optional(IsReadOnlySchema),
        user_id: v.optional(UserIdSchema),
        comment: v.optional(v.string()),
        allowed_ips: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.description('IP address'),
                v.metadata({ examples: ['127.0.0.1'] }),
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ AuthKey: AuthKeySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthKeysViewAuthKeyId: t.procedure
    .input(v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          AuthKey: AuthKeySchema,
          User: v.partial(
            v.object({
              id: UserIdSchema,
              org_id: v.nullable(OrganisationIdSchema),
              email: v.nullable(v.pipe(v.string(), v.email())),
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
      v.object({
        authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]),
        read_only: v.optional(IsReadOnlySchema),
        comment: v.optional(v.string()),
        allowed_ips: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.description('IP address'),
                v.metadata({ examples: ['127.0.0.1'] }),
              ),
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          AuthKey: AuthKeySchema,
          User: v.partial(
            v.object({
              id: UserIdSchema,
              org_id: v.nullable(OrganisationIdSchema),
              email: v.nullable(v.pipe(v.string(), v.email())),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthKeysDeleteAuthKeyId: t.procedure
    .input(v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['AuthKey deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['AuthKey deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/auth_keys/delete/1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
