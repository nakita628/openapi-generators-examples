import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RightsSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAccessTokenQuery: t.procedure
    .input(
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorize: t.procedure
    .input(z.object({ oauth_token: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorize: t.procedure
    .input(
      z.object({
        almighty: z.string().exactOptional(),
        access_organisations: z.string().exactOptional(),
        manage_organisations: z.string().exactOptional(),
        manage_organisations_services: z.string().exactOptional(),
        manage_organisations_applications: z.string().exactOptional(),
        manage_organisations_members: z.string().exactOptional(),
        access_organisations_bills: z.string().exactOptional(),
        access_organisations_credit_count: z.string().exactOptional(),
        access_organisations_consumption_statistics: z.string().exactOptional(),
        access_personal_information: z.string().exactOptional(),
        manage_personal_information: z.string().exactOptional(),
        manage_ssh_keys: z.string().exactOptional(),
        manage_services: z.string().exactOptional(),
        manage_applications: z.string().exactOptional(),
        access_bills: z.string().exactOptional(),
        access_credit_count: z.string().exactOptional(),
        access_consumption_statistics: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestToken: t.procedure
    .input(
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestTokenQuery: t.procedure
    .input(
      z.object({
        oauth_consumer_key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        oauth_signature_method: z.string().exactOptional(),
        oauth_signature: z.string().exactOptional(),
        oauth_timestamp: z.string().exactOptional(),
        oauth_nonce: z.string().exactOptional(),
        oauth_version: z.string().exactOptional(),
        oauth_verifier: z.string().exactOptional(),
        oauth_callback: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
        oauth_callback_confirmed: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthRights: t.procedure.output(RightsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
