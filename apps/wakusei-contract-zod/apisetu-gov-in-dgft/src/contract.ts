import { oc } from '@orpc/contract'
import * as z from 'zod'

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
    .input(z.object({ iec: z.string() }))
    .output(
      z.object({
        addressLine1: z
          .string()
          .min(1)
          .meta({ examples: ['Noida'] }),
        addressLine2: z.string().meta({ examples: [''] }),
        branch: z
          .array(
            z.object({
              badd1: z
                .string()
                .min(1)
                .meta({ examples: ['Bokaro'] }),
              badd2: z.string().meta({ examples: [''] }),
              branchCode: z
                .string()
                .min(1)
                .meta({ examples: [1] }),
              city: z
                .string()
                .min(1)
                .meta({ examples: ['Bokaro'] }),
              pin: z
                .string()
                .min(1)
                .meta({ examples: [827012] }),
              state: z
                .string()
                .min(1)
                .meta({ examples: ['JHARKHAND'] }),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        city: z
          .string()
          .min(1)
          .meta({ examples: ['Bokaro'] }),
        dataAsOn: z.iso.datetime({ offset: true }),
        directors: z
          .array(
            z.object({
              name: z
                .string()
                .min(1)
                .meta({ examples: ["Mukund's IEC"] }),
            }),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        entityName: z
          .string()
          .min(1)
          .meta({ examples: ["Mukund's IEC"] }),
        exporterType: z
          .string()
          .min(1)
          .meta({ examples: [1] }),
        iec: z
          .string()
          .min(1)
          .meta({ examples: ['CGRPK3746C'] }),
        iecIssueDate: z
          .string()
          .min(1)
          .meta({ examples: [8062020] }),
        iecModificationDate: z.string().meta({ examples: [''] }),
        iecStatus: z
          .string()
          .min(0)
          .meta({ examples: [0] }),
        natureOfConcern: z
          .string()
          .min(1)
          .meta({ examples: [1] }),
        pan: z
          .string()
          .min(1)
          .meta({ examples: ['CGRPK3746CFT001'] }),
        pin: z
          .string()
          .min(1)
          .meta({ examples: [827012] }),
        state: z
          .string()
          .min(1)
          .meta({ examples: ['JHARKHAND'] }),
      }),
    ),
}
