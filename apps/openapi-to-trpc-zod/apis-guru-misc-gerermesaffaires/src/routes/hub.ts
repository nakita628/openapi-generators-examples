import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const hubRouter = t.router({
  getHubBusinessGroupsIdMenus: t.procedure
    .input(z.object({ Id: z.string().meta({ examples: ['P156HUFHA476'] }) }))
    .output(
      z.object({
        Menus: z
          .array(
            z.object({
              Class: z
                .string()
                .meta({ examples: ['Customer'] })
                .exactOptional(),
              Id: z
                .string()
                .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['My Folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        SpaceId: z
          .string()
          .meta({ examples: ['PFHIAH4684'] })
          .exactOptional(),
        SpaceName: z
          .string()
          .meta({ examples: ['Mon entreprise'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubDocuments: t.procedure
    .input(
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        AddContractAllowed: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Document'] })
            .exactOptional(),
        }),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['T1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubMenus: t.procedure
    .output(
      z.object({
        Menus: z
          .array(
            z.object({
              Class: z
                .string()
                .meta({ examples: ['Customer'] })
                .exactOptional(),
              Id: z
                .string()
                .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['My Folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        SpaceId: z
          .string()
          .meta({ examples: ['PFHIAH4684'] })
          .exactOptional(),
        SpaceName: z
          .string()
          .meta({ examples: ['Mon entreprise'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubMenusAll: t.procedure
    .output(
      z.object({
        BusinessGroup: z
          .object({
            Id: z
              .string()
              .meta({ examples: ['Piozhgzihgiahgoi'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['My BusinessGroup'] })
              .exactOptional(),
          })
          .exactOptional(),
        Menus: z
          .array(
            z.object({
              Class: z
                .string()
                .meta({ examples: ['Customer'] })
                .exactOptional(),
              Id: z
                .string()
                .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['My Folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        SpaceId: z
          .string()
          .meta({ examples: ['PFHIAH4684'] })
          .exactOptional(),
        SpaceName: z
          .string()
          .meta({ examples: ['Mon entreprise'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubPayslips: t.procedure
    .input(
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        AddContractAllowed: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Document'] })
            .exactOptional(),
        }),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['T1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubSpacesSpaceIdDocuments: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Document'] })
            .exactOptional(),
        }),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['T1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubSpacesSpaceIdMenus: t.procedure
    .input(z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) }))
    .output(
      z.object({
        Folders: z
          .array(
            z.object({
              Id: z
                .string()
                .meta({ examples: ['PIHDOIAH81'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['My Folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        Workbooks: z.array(z.string().meta({ examples: ['customer'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubSpacesSpaceIdPayslips: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Document'] })
            .exactOptional(),
        }),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['T1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
