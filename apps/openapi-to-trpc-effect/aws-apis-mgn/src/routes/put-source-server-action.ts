import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SourceServerActionDocumentSchema,
  SsmExternalParameterSchema,
  SsmParameterStoreParametersSchema,
} from '../components'

const t = initTRPC.create()

export const PutSourceServerActionRouter = t.router({
  postPutSourceServerAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actionID: Schema.String.check(
            Schema.isPattern(/[0-9a-zA-Z]$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Source server post migration custom action ID.' }),
          actionName: Schema.String.check(
            Schema.isPattern(/^[^\s\x00]( *[^\s\x00])*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'Source server post migration custom action name.' }),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Source server post migration custom action active status.',
            }),
          ),
          category: Schema.optionalKey(
            Schema.Literals([
              'DISASTER_RECOVERY',
              'OPERATING_SYSTEM',
              'LICENSE_AND_SUBSCRIPTION',
              'VALIDATION',
              'OBSERVABILITY',
              'SECURITY',
              'NETWORKING',
              'CONFIGURATION',
              'BACKUP',
              'OTHER',
            ]).annotate({ description: 'Source server post migration custom action category.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Source server post migration custom action description.' }),
          ),
          documentIdentifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'Source server post migration custom action document identifier.',
          }),
          documentVersion: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)).annotate({
              description: 'Source server post migration custom action document version.',
            }),
          ),
          externalParameters: Schema.optionalKey(
            Schema.Record(Schema.String, SsmExternalParameterSchema).annotate({
              description: 'Source server post migration custom action external parameters.',
            }),
          ),
          mustSucceedForCutover: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Source server post migration custom action must succeed for cutover.',
            }),
          ),
          order: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1001),
            Schema.isLessThanOrEqualTo(10000),
          ).annotate({ description: 'Source server post migration custom action order.' }),
          parameters: Schema.optionalKey(
            Schema.Record(Schema.String, SsmParameterStoreParametersSchema).annotate({
              description: 'Source server post migration custom action parameters.',
            }),
          ),
          sourceServerID: Schema.String.check(
            Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 19, {
              expected: 'a string of 19 characters',
            }),
          ).annotate({ description: 'Source server ID.' }),
          timeoutSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Source server post migration custom action timeout in seconds.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceServerActionDocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
