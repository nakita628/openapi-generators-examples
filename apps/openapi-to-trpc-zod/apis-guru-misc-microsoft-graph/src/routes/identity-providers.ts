import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphIdentityProviderCollectionResponseSchema,
  MicrosoftGraphIdentityProviderSchema,
} from '../components'

const t = initTRPC.create()

export const identityProvidersRouter = t.router({
  getIdentityProviders: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'clientId',
              'clientId desc',
              'clientSecret',
              'clientSecret desc',
              'name',
              'name desc',
              'type',
              'type desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'clientId', 'clientSecret', 'name', 'type']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityProviderCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProviders: t.procedure
    .input(MicrosoftGraphIdentityProviderSchema)
    .output(MicrosoftGraphIdentityProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProvidersCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProvidersMicrosoftGraphAvailableProviderTypes: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({ value: z.array(z.string().nullable()).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProvidersIdentityProviderId: t.procedure
    .input(
      z.object({
        'identityProvider-id': z.string(),
        $select: z
          .array(z.enum(['id', 'clientId', 'clientSecret', 'name', 'type']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProvidersIdentityProviderId: t.procedure
    .input(z.object({ 'identityProvider-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProvidersIdentityProviderId: t.procedure
    .input(
      z.object({ 'identityProvider-id': z.string(), body: MicrosoftGraphIdentityProviderSchema }),
    )
    .output(MicrosoftGraphIdentityProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
