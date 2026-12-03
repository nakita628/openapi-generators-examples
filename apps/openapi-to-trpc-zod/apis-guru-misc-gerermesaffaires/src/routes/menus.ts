import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const menusRouter = t.router({
  getMenus: t.procedure
    .output(
      z.object({
        Label: z
          .string()
          .meta({ examples: ['Dossier banque'] })
          .exactOptional(),
        MenuId: z
          .string()
          .meta({ examples: ['PFHIAH4684'] })
          .exactOptional(),
        Pictogram: z
          .string()
          .meta({ examples: ['KPFJAPFJKA'] })
          .exactOptional(),
        SubMenus: z
          .array(
            z.object({
              Label: z
                .string()
                .meta({ examples: ['Dossier banque'] })
                .exactOptional(),
              MenuId: z
                .string()
                .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                .exactOptional(),
              Pictogram: z
                .string()
                .meta({ examples: ['KPFJAPFJKA'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMenusMenuIdDocuments: t.procedure
    .input(
      z.object({
        menuId: z.string().meta({ examples: ['P156HUFHA476'] }),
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
        Report: z
          .object({})
          .meta({ examples: ['T1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
