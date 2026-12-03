import { os } from '@orpc/server'
import * as z from 'zod'

export const getMenus = os
  .route({
    method: 'GET',
    path: '/menus',
    description: 'Returns predefined entries',
    successDescription: 'menu tree of the hub/box',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMenusMenuIdDocuments = os
  .route({
    method: 'POST',
    path: '/menus/{menuId}/documents',
    description: 'add a document to the target menuId',
    successStatus: 201,
    successDescription: 'Report of upload',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
