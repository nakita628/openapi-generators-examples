import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttorneysSchema,
  CaseDocumentsSchema,
  CaseSchema,
  DocketEntriesSchema,
  DocketEntryPrimaryDocumentsSchema,
  DocketEntrySecondaryDocumentsSchema,
  HearingsSchema,
  JudgesSchema,
  PartiesSchema,
  RelatedCasesSchema,
} from '../components'

const t = initTRPC.create()

export const caseRouter = t.router({
  getCaseCaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdAttorneys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          isVisible: Schema.optionalKey(Schema.Boolean),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttorneysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocketEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          docketNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sortBy: Schema.optionalKey(Schema.Literals(['latest to oldest', 'oldest to latest'])),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocketEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocketEntriesPrimaryDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['CASEgued96d541f794'] }),
          docketNumber: Schema.Number.check(Schema.isInt()),
          inLibrary: Schema.optionalKey(Schema.Boolean),
          afterFirstFetchDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          libraryDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocketEntryPrimaryDocumentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocketEntriesSecondaryDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          docketNumber: Schema.Number.check(Schema.isInt()),
          inLibrary: Schema.optionalKey(Schema.Boolean),
          afterFirstFetchDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          libraryDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocketEntrySecondaryDocumentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          inLibrary: Schema.optionalKey(Schema.Boolean),
          afterFirstFetchDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          libraryDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          firstFetchDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortBy: Schema.optionalKey(Schema.Literals(['latest to oldest', 'oldest to latest'])),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseDocumentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdHearings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          sortBy: Schema.optionalKey(Schema.Literals(['latest to oldest', 'oldest to latest'])),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HearingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdJudges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          isVisible: Schema.optionalKey(Schema.Boolean),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JudgesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdParties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          isVisible: Schema.optionalKey(Schema.Boolean),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          partyRoleId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 18, {
                expected: 'a string of 18 characters',
              }),
            ),
          ),
          partyRoleGroupId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 18, {
                expected: 'a string of 18 characters',
              }),
            ),
          ),
          attorneyRepresentationTypeId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 18, {
                expected: 'a string of 18 characters',
              }),
            ),
          ),
          partyClassificationType: Schema.optionalKey(
            Schema.Literals(['INDIVIDUAL', 'COMPANY', 'OTHER']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdRelatedCases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelatedCasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
