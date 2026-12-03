import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema,
  MicrosoftGraphCertificateBasedAuthConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const certificateBasedAuthConfigurationRouter = t.router({
  getCertificateBasedAuthConfiguration: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'certificateAuthorities', 'certificateAuthorities desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'certificateAuthorities']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCertificateBasedAuthConfiguration: t.procedure
    .input(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
    .output(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCertificateBasedAuthConfigurationCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(
      z.object({
        'certificateBasedAuthConfiguration-id': z.string(),
        $select: z
          .array(z.enum(['id', 'certificateAuthorities']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(z.object({ 'certificateBasedAuthConfiguration-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(
      z.object({
        'certificateBasedAuthConfiguration-id': z.string(),
        body: MicrosoftGraphCertificateBasedAuthConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
