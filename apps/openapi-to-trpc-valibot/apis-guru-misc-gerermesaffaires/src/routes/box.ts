import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const boxRouter = t.router({
  getBoxMenus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
