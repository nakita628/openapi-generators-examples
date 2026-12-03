import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphApplicationServicePrincipalSchema,
  MicrosoftGraphApplicationTemplateCollectionResponseSchema,
  MicrosoftGraphApplicationTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const applicationTemplatesRouter = t.router({
  getApplicationTemplates: t.procedure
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
              'categories',
              'categories desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'homePageUrl',
              'homePageUrl desc',
              'logoUrl',
              'logoUrl desc',
              'publisher',
              'publisher desc',
              'supportedProvisioningTypes',
              'supportedProvisioningTypes desc',
              'supportedSingleSignOnModes',
              'supportedSingleSignOnModes desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'categories',
              'description',
              'displayName',
              'homePageUrl',
              'logoUrl',
              'publisher',
              'supportedProvisioningTypes',
              'supportedSingleSignOnModes',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphApplicationTemplateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationTemplatesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationTemplatesApplicationTemplateId: t.procedure
    .input(
      z.object({
        'applicationTemplate-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'categories',
              'description',
              'displayName',
              'homePageUrl',
              'logoUrl',
              'publisher',
              'supportedProvisioningTypes',
              'supportedSingleSignOnModes',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphApplicationTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationTemplatesApplicationTemplateIdMicrosoftGraphInstantiate: t.procedure
    .input(
      z.object({
        'applicationTemplate-id': z.string(),
        displayName: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphApplicationServicePrincipalSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
