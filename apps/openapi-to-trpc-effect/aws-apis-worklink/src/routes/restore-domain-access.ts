import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RestoreDomainAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const restoreDomainAccessRouter = t.router({
  postRestoreDomainAccess: t.procedure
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
          DomainName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ).annotate({ description: 'The name of the domain.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestoreDomainAccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
