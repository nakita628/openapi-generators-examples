import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateWebsiteAuthorizationProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const disassociateWebsiteAuthorizationProviderRouter = t.router({
  postDisassociateWebsiteAuthorizationProvider: t.procedure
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
          AuthorizationProviderId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'A unique identifier for the authorization provider.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateWebsiteAuthorizationProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
