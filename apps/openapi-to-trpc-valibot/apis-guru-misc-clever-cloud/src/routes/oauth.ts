import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RightsSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      v.partial(
        v.object({
          oauth_consumer_key: v.string(),
          oauth_token: v.string(),
          oauth_signature_method: v.string(),
          oauth_signature: v.string(),
          oauth_timestamp: v.string(),
          oauth_nonce: v.string(),
          oauth_version: v.string(),
          oauth_verifier: v.string(),
          oauth_callback: v.string(),
          oauth_token_secret: v.string(),
          oauth_callback_confirmed: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAccessTokenQuery: t.procedure
    .input(
      v.partial(
        v.object({
          oauth_consumer_key: v.string(),
          oauth_token: v.string(),
          oauth_signature_method: v.string(),
          oauth_signature: v.string(),
          oauth_timestamp: v.string(),
          oauth_nonce: v.string(),
          oauth_version: v.string(),
          oauth_verifier: v.string(),
          oauth_callback: v.string(),
          oauth_token_secret: v.string(),
          oauth_callback_confirmed: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorize: t.procedure
    .input(v.partial(v.object({ oauth_token: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorize: t.procedure
    .input(
      v.partial(
        v.object({
          almighty: v.string(),
          access_organisations: v.string(),
          manage_organisations: v.string(),
          manage_organisations_services: v.string(),
          manage_organisations_applications: v.string(),
          manage_organisations_members: v.string(),
          access_organisations_bills: v.string(),
          access_organisations_credit_count: v.string(),
          access_organisations_consumption_statistics: v.string(),
          access_personal_information: v.string(),
          manage_personal_information: v.string(),
          manage_ssh_keys: v.string(),
          manage_services: v.string(),
          manage_applications: v.string(),
          access_bills: v.string(),
          access_credit_count: v.string(),
          access_consumption_statistics: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestToken: t.procedure
    .input(
      v.partial(
        v.object({
          oauth_consumer_key: v.string(),
          oauth_token: v.string(),
          oauth_signature_method: v.string(),
          oauth_signature: v.string(),
          oauth_timestamp: v.string(),
          oauth_nonce: v.string(),
          oauth_version: v.string(),
          oauth_verifier: v.string(),
          oauth_callback: v.string(),
          oauth_token_secret: v.string(),
          oauth_callback_confirmed: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestTokenQuery: t.procedure
    .input(
      v.partial(
        v.object({
          oauth_consumer_key: v.string(),
          oauth_token: v.string(),
          oauth_signature_method: v.string(),
          oauth_signature: v.string(),
          oauth_timestamp: v.string(),
          oauth_nonce: v.string(),
          oauth_version: v.string(),
          oauth_verifier: v.string(),
          oauth_callback: v.string(),
          oauth_token_secret: v.string(),
          oauth_callback_confirmed: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthRights: t.procedure.output(RightsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
