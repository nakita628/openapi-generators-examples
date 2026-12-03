import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        userId: UserIdSchema,
        deviceName: z
          .string()
          .meta({ examples: ['My Authy App'] })
          .exactOptional(),
        skew: z.number().meta({ examples: [0] }),
        period: z.number().meta({ examples: [30] }),
        secretKey: z.string().meta({ examples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'] }),
      }),
    )
    .output(
      z.xor([
        z.object({
          status: StatusOKSchema.exactOptional(),
          deviceName: z
            .string()
            .meta({ examples: ['d1'] })
            .exactOptional(),
        }),
        z.object({ status: z.literal('DEVICE_ALREADY_EXISTS_ERROR').exactOptional() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyConnectionuridomain: t.procedure
    .input(
      z.intersection(
        z.object({
          connectionUriDomain: z.string().meta({ examples: ['core-1234.supertokens.io:3567'] }),
        }),
        TenantInputSchema,
      ),
    )
    .output(z.object({ status: StatusOKSchema, createdNew: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyConnectionuridomainV2: t.procedure
    .input(
      z.intersection(
        z.object({
          connectionUriDomain: z.string().meta({ examples: ['core-1234.supertokens.io:3567'] }),
        }),
        TenantInputV2Schema,
      ),
    )
    .output(z.object({ status: StatusOKSchema, createdNew: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeMultitenancyConnectionuridomainRemove: t.procedure
    .input(
      z.object({
        connectionUriDomain: z.string().meta({ examples: ['core-1234.supertokens.io:3567'] }),
      }),
    )
    .output(z.object({ status: StatusOKSchema, didExist: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyConnectionuridomainList: t.procedure
    .output(
      z.object({
        status: StatusOKSchema,
        connectionUriDomains: z.array(
          z.object({
            connectionUriDomain: z
              .string()
              .meta({ examples: ['core-1234.supertokens.io:3567'] })
              .exactOptional(),
            apps: z
              .array(
                z.object({
                  appId: z
                    .string()
                    .meta({ examples: ['app1'] })
                    .exactOptional(),
                  tenants: z.array(TenantConfigSchema).exactOptional(),
                }),
              )
              .exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyConnectionuridomainListV2: t.procedure
    .output(
      z.object({
        status: StatusOKSchema,
        connectionUriDomains: z.array(
          z.object({
            connectionUriDomain: z
              .string()
              .meta({ examples: ['core-1234.supertokens.io:3567'] })
              .exactOptional(),
            apps: z
              .array(
                z.object({
                  appId: z
                    .string()
                    .meta({ examples: ['app1'] })
                    .exactOptional(),
                  tenants: z.array(TenantConfigV2Schema).exactOptional(),
                }),
              )
              .exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyApp: t.procedure
    .input(
      z.intersection(
        z.object({ appId: z.string().meta({ examples: ['app1'] }) }),
        TenantInputSchema,
      ),
    )
    .output(z.object({ status: StatusOKSchema, createdNew: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyAppV2: t.procedure
    .input(
      z.intersection(
        z.object({ appId: z.string().meta({ examples: ['app1'] }) }),
        TenantInputV2Schema,
      ),
    )
    .output(z.object({ status: StatusOKSchema, createdNew: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeMultitenancyAppRemove: t.procedure
    .input(z.object({ appId: z.string().meta({ examples: ['app1'] }) }))
    .output(z.object({ status: StatusOKSchema, didExist: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyAppList: t.procedure
    .output(
      z.object({
        status: StatusOKSchema,
        apps: z.array(
          z.object({
            appId: z
              .string()
              .meta({ examples: ['app1'] })
              .exactOptional(),
            tenants: z.array(TenantConfigSchema).exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyAppListV2: t.procedure
    .output(
      z.object({
        status: StatusOKSchema,
        apps: z.array(
          z.object({
            appId: z
              .string()
              .meta({ examples: ['app1'] })
              .exactOptional(),
            tenants: z.array(TenantConfigV2Schema).exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
