import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetSecurityControlsResponseSchema,
  ListSecurityControlDefinitionsResponseSchema,
  NonEmptyStringSchema,
} from '../components'

const t = initTRPC.create()

export const securityControlsRouter = t.router({
  postSecurityControlsBatchGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SecurityControlIds: Schema.Array(NonEmptyStringSchema).annotate({
            description:
              ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetSecurityControlsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityControlsDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StandardsArn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/.*\S.*/))),
          NextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSecurityControlDefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
