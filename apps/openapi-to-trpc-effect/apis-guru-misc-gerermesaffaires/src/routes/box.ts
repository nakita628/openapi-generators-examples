import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const boxRouter = t.router({
  getBoxMenus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Menus: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Class: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Customer'] }),
                ),
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['/F/Piozhgzihgiahgoi'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['My Folder'] }),
                ),
              }),
            ),
          ),
          SpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFHIAH4684'] }),
          ),
          SpaceName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
