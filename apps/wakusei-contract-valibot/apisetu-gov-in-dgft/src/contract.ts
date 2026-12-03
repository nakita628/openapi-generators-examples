import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getV1IecIec: oc
    .route({
      method: 'GET',
      path: '/v1/iec/{iec}',
      tags: ['APIs'],
      summary: 'Importer-Exporter Code (IEC) Verification API.',
      description: 'Description of Importer-Exporter Code (IEC) Verification API.',
      successDescription: 'successful operation',
    })
    .input(v.object({ iec: v.string() }))
    .output(
      v.object({
        addressLine1: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['Noida'] }),
        ),
        addressLine2: v.pipe(v.string(), v.metadata({ examples: [''] })),
        branch: v.pipe(
          v.array(
            v.object({
              badd1: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: ['Bokaro'] }),
              ),
              badd2: v.pipe(v.string(), v.metadata({ examples: [''] })),
              branchCode: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [1] }),
              ),
              city: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: ['Bokaro'] }),
              ),
              pin: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [827012] }),
              ),
              state: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: ['JHARKHAND'] }),
              ),
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        city: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['Bokaro'] })),
        dataAsOn: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        directors: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: ["Mukund's IEC"] }),
              ),
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        entityName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ["Mukund's IEC"] }),
        ),
        exporterType: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [1] })),
        iec: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['CGRPK3746C'] }),
        ),
        iecIssueDate: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: [8062020] }),
        ),
        iecModificationDate: v.pipe(v.string(), v.metadata({ examples: [''] })),
        iecStatus: v.pipe(v.pipe(v.string(), v.minCodePoints(0)), v.metadata({ examples: [0] })),
        natureOfConcern: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: [1] }),
        ),
        pan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['CGRPK3746CFT001'] }),
        ),
        pin: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [827012] })),
        state: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['JHARKHAND'] }),
        ),
      }),
    ),
}
