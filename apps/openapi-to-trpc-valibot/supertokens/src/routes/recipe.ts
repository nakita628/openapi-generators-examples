import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  StatusOKSchema,
  TenantConfigSchema,
  TenantConfigV2Schema,
  TenantInputSchema,
  TenantInputV2Schema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const recipeRouter = t.router({
  postRecipeTotpDeviceImport: t.procedure
    .input(
      v.object({
        userId: UserIdSchema,
        deviceName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] }))),
        skew: v.pipe(v.number(), v.metadata({ examples: [0] })),
        period: v.pipe(v.number(), v.metadata({ examples: [30] })),
        secretKey: v.pipe(
          v.string(),
          v.metadata({ examples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            status: StatusOKSchema,
            deviceName: v.pipe(v.string(), v.metadata({ examples: ['d1'] })),
          }),
        ),
        v.partial(v.object({ status: v.literal('DEVICE_ALREADY_EXISTS_ERROR') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyConnectionuridomain: t.procedure
    .input(
      v.intersect([
        v.object({
          connectionUriDomain: v.pipe(
            v.string(),
            v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
          ),
        }),
        TenantInputSchema,
      ]),
    )
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyConnectionuridomainV2: t.procedure
    .input(
      v.intersect([
        v.object({
          connectionUriDomain: v.pipe(
            v.string(),
            v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
          ),
        }),
        TenantInputV2Schema,
      ]),
    )
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeMultitenancyConnectionuridomainRemove: t.procedure
    .input(
      v.object({
        connectionUriDomain: v.pipe(
          v.string(),
          v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
        ),
      }),
    )
    .output(v.object({ status: StatusOKSchema, didExist: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyConnectionuridomainList: t.procedure
    .output(
      v.object({
        status: StatusOKSchema,
        connectionUriDomains: v.array(
          v.partial(
            v.object({
              connectionUriDomain: v.pipe(
                v.string(),
                v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
              ),
              apps: v.array(
                v.partial(
                  v.object({
                    appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
                    tenants: v.array(TenantConfigSchema),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyConnectionuridomainListV2: t.procedure
    .output(
      v.object({
        status: StatusOKSchema,
        connectionUriDomains: v.array(
          v.partial(
            v.object({
              connectionUriDomain: v.pipe(
                v.string(),
                v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
              ),
              apps: v.array(
                v.partial(
                  v.object({
                    appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
                    tenants: v.array(TenantConfigV2Schema),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyApp: t.procedure
    .input(
      v.intersect([
        v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }),
        TenantInputSchema,
      ]),
    )
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyAppV2: t.procedure
    .input(
      v.intersect([
        v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }),
        TenantInputV2Schema,
      ]),
    )
    .output(v.object({ status: StatusOKSchema, createdNew: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeMultitenancyAppRemove: t.procedure
    .input(v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }))
    .output(v.object({ status: StatusOKSchema, didExist: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyAppList: t.procedure
    .output(
      v.object({
        status: StatusOKSchema,
        apps: v.array(
          v.partial(
            v.object({
              appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
              tenants: v.array(TenantConfigSchema),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyAppListV2: t.procedure
    .output(
      v.object({
        status: StatusOKSchema,
        apps: v.array(
          v.partial(
            v.object({
              appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
              tenants: v.array(TenantConfigV2Schema),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
