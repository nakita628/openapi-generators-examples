import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
        }),
      ),
    )
    .output(v.array(AuthenticationTokenSchema))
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
    .input(v.object({ token: v.string() }))
    .output(AuthenticationTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticationTokensToken: t.procedure
    .input(v.object({ token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationTokensTokenExchange: t.procedure
    .input(
      v.object({
        token: v.string(),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(CustomerLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        acl: v.optional(AclSchema),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Session created time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customClaims: v.optional(
          v.pipe(
            v.any(),
            v.metadata({
              examples: [
                {
                  documents: ['identity-proof', 'address-proof'],
                  redirectUrl: 'https://mywebsite.com',
                },
              ],
            }),
          ),
        ),
        customerId: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The customer's ID."),
            v.metadata({ readOnly: true }),
          ),
        ),
        expiredTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Session expired time. Defaults to one hour.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description('The session identifier string.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        invalidate: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to invalidate token after exchange or not.'),
          v.metadata({ examples: [true], writeOnly: true }),
        ),
        oneTimePassword: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{6}$/)),
            v.description('The one time password sent via an email. Should contain digits only.'),
            v.metadata({ examples: ['123456'], writeOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.literal('customer'),
            v.description('Session type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Session updated time.')),
        ),
      }),
    )
    .output(CustomerJWTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
