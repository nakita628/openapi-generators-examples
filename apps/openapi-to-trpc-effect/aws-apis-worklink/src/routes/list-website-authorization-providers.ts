import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListWebsiteAuthorizationProvidersResponseSchema } from '../components'

const t = initTRPC.create()

export const listWebsiteAuthorizationProvidersRouter = t.router({
  postListWebsiteAuthorizationProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          FleetArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'The ARN of the fleet.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWebsiteAuthorizationProvidersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
