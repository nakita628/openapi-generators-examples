import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdAttorneys: t.procedure
    .input(
      v.object({
        caseId: v.pipe(v.string(), v.codePoints(18)),
        isVisible: v.optional(v.boolean()),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AttorneysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocketEntries: t.procedure
    .input(
      v.object({
        caseId: v.pipe(v.string(), v.codePoints(18)),
        docketNumber: v.optional(v.pipe(v.number(), v.integer())),
        sortBy: v.optional(v.picklist(['latest to oldest', 'oldest to latest'])),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DocketEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocketEntriesPrimaryDocuments: t.procedure
    .input(
      v.object({
        caseId: v.pipe(
          v.pipe(v.string(), v.codePoints(18)),
          v.metadata({ examples: ['CASEgued96d541f794'] }),
        ),
        docketNumber: v.pipe(v.number(), v.integer()),
        inLibrary: v.optional(v.boolean()),
        afterFirstFetchDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
        ),
        libraryDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
        ),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DocketEntryPrimaryDocumentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocketEntriesSecondaryDocuments: t.procedure
    .input(
      v.object({
        caseId: v.pipe(v.string(), v.codePoints(18)),
        docketNumber: v.pipe(v.number(), v.integer()),
        inLibrary: v.optional(v.boolean()),
        afterFirstFetchDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
        ),
        libraryDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
        ),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DocketEntrySecondaryDocumentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocuments: t.procedure
    .input(
      v.object({
        caseId: v.pipe(v.string(), v.codePoints(18)),
        inLibrary: v.optional(v.boolean()),
        afterFirstFetchDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
        ),
        libraryDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
        ),
        firstFetchDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
        ),
        sortBy: v.optional(v.picklist(['latest to oldest', 'oldest to latest'])),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CaseDocumentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdHearings: t.procedure
    .input(
      v.object({
        caseId: v.pipe(v.string(), v.codePoints(18)),
        sortBy: v.optional(v.picklist(['latest to oldest', 'oldest to latest'])),
        pageNumber: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        ),
      }),
    )
    .output(HearingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdJudges: t.procedure
    .input(
      v.object({
        caseId: v.pipe(v.string(), v.codePoints(18)),
        isVisible: v.optional(v.boolean()),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(JudgesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdParties: t.procedure
    .input(
      v.object({
        caseId: v.pipe(v.string(), v.codePoints(18)),
        isVisible: v.optional(v.boolean()),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
        partyRoleId: v.optional(v.pipe(v.string(), v.codePoints(18))),
        partyRoleGroupId: v.optional(v.pipe(v.string(), v.codePoints(18))),
        attorneyRepresentationTypeId: v.optional(v.pipe(v.string(), v.codePoints(18))),
        partyClassificationType: v.optional(v.picklist(['INDIVIDUAL', 'COMPANY', 'OTHER'])),
      }),
    )
    .output(PartiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdRelatedCases: t.procedure
    .input(
      v.object({
        caseId: v.pipe(v.string(), v.codePoints(18)),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(RelatedCasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
