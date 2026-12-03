import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const associateDomainRouter = t.router({
  postAssociateDomain: t.procedure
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
          ).annotate({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
          DomainName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ).annotate({ description: 'The fully qualified domain name (FQDN).' }),
          DisplayName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The name to display.' }),
          ),
          AcmCertificateArn: Schema.String.check(
            Schema.isPattern(
              /arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/,
            ),
          ).annotate({
            description:
              'The ARN of an issued ACM certificate that is valid for the domain being associated.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
