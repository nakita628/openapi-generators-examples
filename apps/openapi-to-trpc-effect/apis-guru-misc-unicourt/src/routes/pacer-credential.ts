import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PacerCredentialListResponseSchema,
  PacerCredentialRequestSchema,
  PacerCredentialSchema,
  SuccessSchema,
} from '../components'

const t = initTRPC.create()

export const pacerCredentialRouter = t.router({
  getPacerCredential: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PacerCredentialListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPacerCredential: t.procedure
    .input(Schema.toStandardSchemaV1(PacerCredentialRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCredentialPacerUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PacerCredentialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePacerCredentialPacerUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
