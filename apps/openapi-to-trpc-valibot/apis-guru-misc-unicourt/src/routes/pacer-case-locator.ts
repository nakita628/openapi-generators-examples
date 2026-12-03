import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PCLCaseSchema, PCLPartySchema } from '../components'

const t = initTRPC.create()

export const pacerCaseLocatorRouter = t.router({
  getPacerCaseLocatorCaseSearchAllCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.pipe(v.number(), v.integer())),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorCaseSearchAppealCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.pipe(v.number(), v.integer())),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        natureOfSuitsArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        ),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorCaseSearchBankruptcyCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.pipe(v.number(), v.integer())),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.pipe(v.number(), v.integer())),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        federalBankruptcyChapterArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        caseDischargedStartDate: v.optional(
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
        caseDischargedEndDate: v.optional(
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
        caseDismissedStartDate: v.optional(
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
        caseDismissedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorCaseSearchCivilCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.pipe(v.number(), v.integer())),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.pipe(v.number(), v.integer())),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        natureOfSuitsArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorCaseSearchCriminalCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.pipe(v.number(), v.integer())),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.pipe(v.number(), v.integer())),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorCaseSearchMultiDistrictCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        jpmlNumber: v.optional(v.pipe(v.number(), v.integer())),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.pipe(v.number(), v.integer())),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.pipe(v.number(), v.integer())),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchAllCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(v.boolean()),
        partyRoleArray: v.optional(
          v.array(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
              v.metadata({ examples: ['plantiff'] }),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.pipe(v.number(), v.integer())),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.pipe(v.number(), v.integer())),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseYearFrom: v.optional(v.pipe(v.number(), v.integer())),
        caseYearTo: v.optional(v.pipe(v.number(), v.integer())),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchAppealCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(v.boolean()),
        partyRoleArray: v.optional(
          v.array(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
              v.metadata({ examples: ['plantiff'] }),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.pipe(v.number(), v.integer())),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.pipe(v.number(), v.integer())),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseYearFrom: v.optional(v.pipe(v.number(), v.integer())),
        caseYearTo: v.optional(v.pipe(v.number(), v.integer())),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchBankruptcyCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(v.boolean()),
        partyRoleArray: v.optional(
          v.array(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
              v.metadata({ examples: ['plantiff'] }),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.pipe(v.number(), v.integer())),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.pipe(v.number(), v.integer())),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseYearFrom: v.optional(v.pipe(v.number(), v.integer())),
        caseYearTo: v.optional(v.pipe(v.number(), v.integer())),
        ssnOrEin: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(9)))),
        fourDigitSsn: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4)))),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        caseDischargedStartDate: v.optional(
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
        caseDischargedEndDate: v.optional(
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
        caseDismissedStartDate: v.optional(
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
        caseDismissedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchCivilCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(v.boolean()),
        partyRoleArray: v.optional(
          v.array(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
              v.metadata({ examples: ['plantiff'] }),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.pipe(v.number(), v.integer())),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.pipe(v.number(), v.integer())),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseYearFrom: v.optional(v.pipe(v.number(), v.integer())),
        caseYearTo: v.optional(v.pipe(v.number(), v.integer())),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchCriminalCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(v.boolean()),
        partyRoleArray: v.optional(
          v.array(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
              v.metadata({ examples: ['plantiff'] }),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.pipe(v.number(), v.integer())),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.pipe(v.number(), v.integer())),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseYearFrom: v.optional(v.pipe(v.number(), v.integer())),
        caseYearTo: v.optional(v.pipe(v.number(), v.integer())),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchMultiDistrictCourts: t.procedure
    .input(
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        jpmlNumber: v.optional(v.pipe(v.number(), v.integer())),
        pacerCaseId: v.optional(v.pipe(v.number(), v.integer())),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(v.boolean()),
        partyRoleArray: v.optional(
          v.array(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
              v.metadata({ examples: ['plantiff'] }),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(v.pipe(v.number(), v.integer())),
        caseSequenceNumber: v.optional(v.pipe(v.number(), v.integer())),
        caseYear: v.optional(v.pipe(v.number(), v.integer())),
        caseTypeArray: v.optional(v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))))),
        courtRegionIdArray: v.optional(
          v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        ),
        caseYearFrom: v.optional(v.pipe(v.number(), v.integer())),
        caseYearTo: v.optional(v.pipe(v.number(), v.integer())),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
