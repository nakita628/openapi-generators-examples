import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema,
  MicrosoftGraphCertificateBasedAuthConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const certificateBasedAuthConfigurationRouter = t.router({
  getCertificateBasedAuthConfiguration: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'certificateAuthorities',
                'certificateAuthorities desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'certificateAuthorities'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(
      v.object({
        'certificateBasedAuthConfiguration-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'certificateAuthorities'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(v.object({ 'certificateBasedAuthConfiguration-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId: t.procedure
    .input(
      v.object({
        'certificateBasedAuthConfiguration-id': v.string(),
        body: MicrosoftGraphCertificateBasedAuthConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
