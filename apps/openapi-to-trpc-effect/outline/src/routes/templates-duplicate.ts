import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicySchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesDuplicateRouter = t.router({
  postTemplatesDuplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
          }),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Override the title of the duplicated template.',
            }),
          ),
          collectionId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(TemplateSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
