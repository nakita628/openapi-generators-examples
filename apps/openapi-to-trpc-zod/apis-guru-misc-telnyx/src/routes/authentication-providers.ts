import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActiveSchema,
  AuthenticationProviderCreateSchema,
  AuthenticationProviderSchema,
  NameSchema,
  PaginationMetaSchema,
  SettingsSchema,
  SettingsUrlSchema,
  ShortNameSchema,
} from '../components'

const t = initTRPC.create()

export const authenticationProvidersRouter = t.router({
  getAuthenticationProviders: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        sort: z
          .enum([
            'name',
            '-name',
            'short_name',
            '-short_name',
            'active',
            '-active',
            'created_at',
            '-created_at',
            'updated_at',
            '-updated_at',
          ])
          .default('-created_at')
          .meta({ examples: ['name'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AuthenticationProviderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationProviders: t.procedure
    .input(AuthenticationProviderCreateSchema)
    .output(z.object({ data: AuthenticationProviderSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: AuthenticationProviderSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticationProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: AuthenticationProviderSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationProvidersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        active: ActiveSchema.exactOptional(),
        name: NameSchema.exactOptional(),
        settings: SettingsSchema.exactOptional(),
        settings_url: SettingsUrlSchema.exactOptional(),
        short_name: ShortNameSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: AuthenticationProviderSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
