import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AclSchema,
  AuthenticationTokenSchema,
  CustomerJWTSchema,
  CustomerLinkSchema,
  ResourceIdSchema,
  ServerTimestampSchema,
} from '../components'

const t = initTRPC.create()

export const authenticationTokensRouter = t.router({
  getAuthenticationTokens: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(z.array(AuthenticationTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationTokens: t.procedure
    .input(AuthenticationTokenSchema)
    .output(AuthenticationTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationTokensToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(AuthenticationTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticationTokensToken: t.procedure
    .input(z.object({ token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationTokensTokenExchange: t.procedure
    .input(
      z.object({
        token: z.string(),
        _links: z
          .array(CustomerLinkSchema)
          .min(1)
          .meta({ description: 'The links related to resource.', readOnly: true })
          .exactOptional(),
        acl: AclSchema.exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Session created time.', readOnly: true })
          .exactOptional(),
        customClaims: z
          .any()
          .meta({
            examples: [
              {
                documents: ['identity-proof', 'address-proof'],
                redirectUrl: 'https://mywebsite.com',
              },
            ],
          })
          .exactOptional(),
        customerId: ResourceIdSchema.meta({
          description: "The customer's ID.",
          readOnly: true,
        }).exactOptional(),
        expiredTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Session expired time. Defaults to one hour.' })
          .exactOptional(),
        id: ResourceIdSchema.meta({
          description: 'The session identifier string.',
          readOnly: true,
        }).exactOptional(),
        invalidate: z
          .boolean()
          .default(true)
          .meta({
            description: 'Whether to invalidate token after exchange or not.',
            examples: [true],
            writeOnly: true,
          })
          .exactOptional(),
        oneTimePassword: z
          .string()
          .regex(/^[0-9]{6}$/)
          .meta({
            description: 'The one time password sent via an email. Should contain digits only.',
            examples: ['123456'],
            writeOnly: true,
          })
          .exactOptional(),
        type: z
          .literal('customer')
          .meta({ description: 'Session type.', readOnly: true })
          .exactOptional(),
        updatedTime: ServerTimestampSchema.meta({
          description: 'Session updated time.',
        }).exactOptional(),
      }),
    )
    .output(CustomerJWTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
