import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            '-created_at',
          ),
          v.metadata({ examples: ['name'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(AuthenticationProviderSchema), meta: PaginationMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationProviders: t.procedure
    .input(AuthenticationProviderCreateSchema)
    .output(v.partial(v.object({ data: AuthenticationProviderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: AuthenticationProviderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticationProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: AuthenticationProviderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationProvidersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        active: v.optional(ActiveSchema),
        name: v.optional(NameSchema),
        settings: v.optional(SettingsSchema),
        settings_url: v.optional(SettingsUrlSchema),
        short_name: v.optional(ShortNameSchema),
      }),
    )
    .output(v.partial(v.object({ data: AuthenticationProviderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
