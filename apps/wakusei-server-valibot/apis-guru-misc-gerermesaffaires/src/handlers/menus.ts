import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMenus = os
  .route({
    method: 'GET',
    path: '/menus',
    description: 'Returns predefined entries',
    successDescription: 'menu tree of the hub/box',
  })
  .output(
    v.partial(
      v.object({
        Label: v.pipe(v.string(), v.metadata({ examples: ['Dossier banque'] })),
        MenuId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
        Pictogram: v.pipe(v.string(), v.metadata({ examples: ['KPFJAPFJKA'] })),
        SubMenus: v.array(
          v.partial(
            v.object({
              Label: v.pipe(v.string(), v.metadata({ examples: ['Dossier banque'] })),
              MenuId: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
              Pictogram: v.pipe(v.string(), v.metadata({ examples: ['KPFJAPFJKA'] })),
            }),
          ),
        ),
      }),
    ),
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
    v.object({
      menuId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
      Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
      Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
      File: v.partial(
        v.object({
          Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
        }),
      ),
      Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
    }),
  )
  .output(
    v.partial(v.object({ Report: v.pipe(v.object({}), v.metadata({ examples: ['T1234'] })) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
