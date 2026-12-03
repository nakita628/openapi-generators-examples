import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.array(
        z.object({
          AuthKey: AuthKeySchema.exactOptional(),
          User: z
            .object({ id: UserIdSchema.exactOptional(), email: z.email().exactOptional() })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeys: t.procedure
    .input(
      z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        id: AuthKeyIdSchema.exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        authkey_start: z
          .string()
          .meta({ description: 'Search term matching the first 4 characters of the authkey' })
          .exactOptional(),
        authkey_end: z
          .string()
          .meta({ description: 'Search term matching the last 4 characters of the authkey' })
          .exactOptional(),
        created: DateRestSearchFilterSchema.exactOptional(),
        expiration: DateRestSearchFilterSchema.exactOptional(),
        read_only: IsReadOnlySchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .string()
          .meta({
            description: 'Stringified JSON array of the IP addresses.',
            examples: ['["127.0.0.1","127.0.0.2"]'],
          })
          .exactOptional(),
        last_used: DateRestSearchFilterSchema.exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          AuthKey: AuthKeySchema.exactOptional(),
          User: z
            .object({ id: UserIdSchema.exactOptional(), email: z.email().exactOptional() })
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeysAddUserId: t.procedure
    .input(
      z.object({
        userId: UserIdSchema,
        uuid: UUIDSchema.exactOptional(),
        read_only: IsReadOnlySchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
          .nullable()
          .exactOptional(),
      }),
    )
    .output(z.object({ AuthKey: AuthKeySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthKeysViewAuthKeyId: t.procedure
    .input(z.object({ authKeyId: z.xor([AuthKeyIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        AuthKey: AuthKeySchema.exactOptional(),
        User: z
          .object({
            id: UserIdSchema.exactOptional(),
            org_id: OrganisationIdSchema.nullable().exactOptional(),
            email: z.email().nullable().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeysEditAuthKeyId: t.procedure
    .input(
      z.object({
        authKeyId: z.xor([AuthKeyIdSchema, UUIDSchema]),
        read_only: IsReadOnlySchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
          .nullable()
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        AuthKey: AuthKeySchema.exactOptional(),
        User: z
          .object({
            id: UserIdSchema.exactOptional(),
            org_id: OrganisationIdSchema.nullable().exactOptional(),
            email: z.email().nullable().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthKeysDeleteAuthKeyId: t.procedure
    .input(z.object({ authKeyId: z.xor([AuthKeyIdSchema, UUIDSchema]) }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['AuthKey deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['AuthKey deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/auth_keys/delete/1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
