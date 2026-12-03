import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const boxRouter = t.router({
  getBoxMenus: t.procedure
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
})
