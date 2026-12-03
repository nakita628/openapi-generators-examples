import { os } from '@orpc/server'
import * as z from 'zod'

export const getBoxMenus = os
  .route({
    method: 'GET',
    path: '/box/menus',
    description: 'Returns predefined folders and workbooks of the Box for all the spaces',
    successDescription: 'menus tree of the hub/box',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
