import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateIdentityProviderConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const updateIdentityProviderConfigurationRouter = t.router({
  postUpdateIdentityProviderConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FleetArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'The ARN of the fleet.' }),
          IdentityProviderType: Schema.Literal('SAML').annotate({
            description: 'The type of identity provider.',
          }),
          IdentityProviderSamlMetadata: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 204800, {
                expected: 'a string of at most 204800 characters',
              }),
            ).annotate({
              description:
                'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateIdentityProviderConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
