import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBoxMenus = os
  .route({
    method: 'GET',
    path: '/box/menus',
    description: 'Returns predefined folders and workbooks of the Box for all the spaces',
    successDescription: 'menus tree of the hub/box',
  })
  .output(
    v.partial(
      v.object({
        Menus: v.array(
          v.partial(
            v.object({
              Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
              Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
            }),
          ),
        ),
        SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
        SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
