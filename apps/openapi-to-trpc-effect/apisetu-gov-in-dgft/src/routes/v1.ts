import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1IecIec: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ iec: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addressLine1: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['Noida'] }),
          addressLine2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          branch: Schema.Array(
            Schema.Struct({
              badd1: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: ['Bokaro'] }),
              badd2: Schema.String.annotate({ jsonSchemaExamples: [''] }),
              branchCode: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: [1] }),
              city: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: ['Bokaro'] }),
              pin: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: [827012] }),
              state: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: ['JHARKHAND'] }),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
          city: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['Bokaro'] }),
          dataAsOn: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          directors: Schema.Array(
            Schema.Struct({
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: ["Mukund's IEC"] }),
            }),
          ).check(Schema.isMinLength(1), Schema.isUnique()),
          entityName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ["Mukund's IEC"] }),
          exporterType: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: [1] }),
          iec: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['CGRPK3746C'] }),
          iecIssueDate: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: [8062020] }),
          iecModificationDate: Schema.String.annotate({ jsonSchemaExamples: [''] }),
          iecStatus: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
          ).annotate({ jsonSchemaExamples: [0] }),
          natureOfConcern: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: [1] }),
          pan: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['CGRPK3746CFT001'] }),
          pin: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: [827012] }),
          state: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['JHARKHAND'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
