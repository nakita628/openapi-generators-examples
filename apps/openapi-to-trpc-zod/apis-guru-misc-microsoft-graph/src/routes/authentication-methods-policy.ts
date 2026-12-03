import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema,
  MicrosoftGraphAuthenticationMethodConfigurationSchema,
  MicrosoftGraphAuthenticationMethodsPolicySchema,
} from '../components'

const t = initTRPC.create()

export const authenticationMethodsPolicyRouter = t.router({
  getAuthenticationMethodsPolicy: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'policyVersion',
              'reconfirmationInDays',
              'registrationEnforcement',
              'authenticationMethodConfigurations',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'authenticationMethodConfigurations']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationMethodsPolicy: t.procedure
    .input(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .output(MicrosoftGraphAuthenticationMethodsPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationMethodsPolicyAuthenticationMethodConfigurations: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'state', 'state desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'state']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAuthenticationMethodConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationMethodsPolicyAuthenticationMethodConfigurations: t.procedure
    .input(MicrosoftGraphAuthenticationMethodConfigurationSchema)
    .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationMethodsPolicyAuthenticationMethodConfigurationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        z.object({
          'authenticationMethodConfiguration-id': z.string(),
          $select: z
            .array(z.enum(['id', 'state']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(z.object({ 'authenticationMethodConfiguration-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId:
    t.procedure
      .input(
        z.object({
          'authenticationMethodConfiguration-id': z.string(),
          body: MicrosoftGraphAuthenticationMethodConfigurationSchema,
        }),
      )
      .output(MicrosoftGraphAuthenticationMethodConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
